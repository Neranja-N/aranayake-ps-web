<?php
declare(strict_types=1);

require_once __DIR__ . '/env.php';
require_once __DIR__ . '/database.php';

final class Security
{
    public const CSRF_COOKIE_NAME = 'aps_csrf_token';
    public const CSRF_HEADER_NAME = 'HTTP_X_CSRF_TOKEN';
    private const MAX_JSON_BODY_BYTES = 262144; // 256 KB max JSON payload

    public static function sendHeaders(): void
    {
        header('Content-Type: application/json; charset=utf-8');
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: DENY');
        header('Referrer-Policy: strict-origin-when-cross-origin');
        header('Permissions-Policy: geolocation=(), microphone=(), camera=()');
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

        if (Env::isProduction()) {
            header('Strict-Transport-Security: max-age=31536000; includeSubDomains');
        }

        // Strict CORS allowlist
        $allowedOrigin = Env::get('ALLOWED_ORIGIN', 'https://aranayake.ps.gov.lk');
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        if ($origin !== '' && hash_equals($allowedOrigin, $origin)) {
            header('Access-Control-Allow-Origin: ' . $allowedOrigin);
            header('Access-Control-Allow-Credentials: true');
            header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
            header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
            header('Vary: Origin');
        }
    }

    public static function jsonResponse(array $payload, int $statusCode = 200): never
    {
        http_response_code($statusCode);
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    /**
     * Safely parses JSON input with strict Content-Type and byte-length cap.
     *
     * @return array<string, mixed>
     */
    public static function getJsonBody(): array
    {
        $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
        if (!str_contains(strtolower($contentType), 'application/json')) {
            self::jsonResponse(['error' => 'Content-Type must be application/json.'], 415);
        }

        $raw = file_get_contents('php://input', false, null, 0, self::MAX_JSON_BODY_BYTES + 1);
        if ($raw === false || strlen($raw) > self::MAX_JSON_BODY_BYTES) {
            self::jsonResponse(['error' => 'Request payload too large.'], 413);
        }

        $decoded = json_decode($raw, true);
        if (!is_array($decoded)) {
            self::jsonResponse(['error' => 'Invalid JSON payload.'], 400);
        }

        return $decoded;
    }

    /**
     * Returns an existing valid CSRF token cookie (preventing parallel-request race
     * conditions in React StrictMode / multi-tab sessions) or issues a fresh one.
     */
    public static function issueCsrfToken(bool $forceRotate = false): string
    {
        $existing = $_COOKIE[self::CSRF_COOKIE_NAME] ?? '';
        if (!$forceRotate && is_string($existing) && preg_match('/^[a-f0-9]{64}$/', $existing)) {
            return $existing;
        }

        $token = bin2hex(random_bytes(32));
        setcookie(self::CSRF_COOKIE_NAME, $token, [
            'expires'  => time() + Env::getInt('JWT_TTL_SECONDS', 28800),
            'path'     => '/',
            'secure'   => Env::isProduction(),
            'httponly' => false, // Must be readable by same-origin SPA to mirror in X-CSRF-Token header
            'samesite' => 'Strict',
        ]);
        $_COOKIE[self::CSRF_COOKIE_NAME] = $token;
        return $token;
    }

    /**
     * Validates double-submit CSRF token on all state-changing requests.
     */
    public static function verifyCsrf(): void
    {
        $cookieToken = $_COOKIE[self::CSRF_COOKIE_NAME] ?? '';
        $headerToken = $_SERVER[self::CSRF_HEADER_NAME] ?? '';

        if ($headerToken === '' && function_exists('getallheaders')) {
            foreach (getallheaders() as $name => $val) {
                if (strtolower((string) $name) === 'x-csrf-token') {
                    $headerToken = (string) $val;
                    break;
                }
            }
        }

        if ($cookieToken === '' || $headerToken === '' || !hash_equals($cookieToken, $headerToken)) {
            self::jsonResponse(['error' => 'Invalid or missing CSRF token.'], 403);
        }
    }

    /**
     * Sanitizes plain text input (strips control chars & tags, enforces UTF-8 & length).
     */
    public static function cleanString(mixed $value, int $maxLength, bool $allowNewlines = false): string
    {
        if (!is_string($value)) {
            return '';
        }
        $clean = trim($value);
        if (!mb_check_encoding($clean, 'UTF-8')) {
            return '';
        }
        $clean = strip_tags($clean);
        $clean = $allowNewlines
            ? preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $clean) ?? ''
            : preg_replace('/[\x00-\x1F\x7F]/u', ' ', $clean) ?? '';

        if (mb_strlen($clean, 'UTF-8') > $maxLength) {
            $clean = mb_substr($clean, 0, $maxLength, 'UTF-8');
        }
        return trim($clean);
    }

    /**
     * Strict URL-safe slug validator / normalizer (ASCII lowercase, digits, hyphens).
     */
    public static function sanitizeSlug(string $input): string
    {
        $slug = strtolower(trim($input));
        $slug = preg_replace('/[^a-z0-9-]+/', '-', $slug) ?? '';
        $slug = trim($slug, '-');
        if (strlen($slug) > 140) {
            $slug = substr($slug, 0, 140);
        }
        return $slug;
    }

    /**
     * Privacy-preserving SHA-256 hash of client IP for brute-force rate limiting.
     */
    public static function clientIpHash(): string
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
        $pepper = Env::get('JWT_SECRET', 'aranayake-ps-pepper');
        return hash('sha256', $ip . '|' . $pepper);
    }

    public static function isRateLimited(string $username): bool
    {
        $maxAttempts = Env::getInt('RATE_LIMIT_MAX_ATTEMPTS', 5);
        $windowMins  = Env::getInt('RATE_LIMIT_WINDOW_MINUTES', 15);
        $cutoff      = (new DateTimeImmutable("-{$windowMins} minutes"))->format('Y-m-d H:i:s');
        $ipHash      = self::clientIpHash();

        $stmt = Database::query(
            'SELECT COUNT(*) AS cnt FROM login_attempts WHERE (ip_hash = :ip_hash OR username = :username) AND attempted_at >= :cutoff',
            [
                'ip_hash'  => $ipHash,
                'username' => $username,
                'cutoff'   => $cutoff,
            ]
        );
        $row = $stmt->fetch();
        return ((int) ($row['cnt'] ?? 0)) >= $maxAttempts;
    }

    public static function recordFailedLogin(string $username): void
    {
        Database::query(
            'INSERT INTO login_attempts (ip_hash, username, attempted_at) VALUES (:ip_hash, :username, NOW())',
            [
                'ip_hash'  => self::clientIpHash(),
                'username' => $username,
            ]
        );
    }

    public static function clearFailedLogins(string $username): void
    {
        Database::query(
            'DELETE FROM login_attempts WHERE ip_hash = :ip_hash OR username = :username',
            [
                'ip_hash'  => self::clientIpHash(),
                'username' => $username,
            ]
        );
    }
}
