<?php
declare(strict_types=1);

require_once __DIR__ . '/env.php';
require_once __DIR__ . '/database.php';

/**
 * OWASP ASVS v5.0 Level 3 Core Security Utility
 *
 * Enforces:
 *  - Strict HTTP security headers (CSP, COOP, CORP, HSTS preload, X-Content-Type-Options, no X-Powered-By)
 *  - Host header & HTTP method allowlisting
 *  - Strict JSON Content-Type, byte-cap, nesting-depth cap, and mass-assignment key allowlisting
 *  - Session-bound HMAC-SHA256 CSRF protection (__Host- cookie prefix in production)
 *  - Database-backed global API & login rate limiting
 */
final class Security
{
    public const CSRF_HEADER_NAME = 'HTTP_X_CSRF_TOKEN';
    private const MAX_JSON_BODY_BYTES = 262144; // 256 KB max JSON payload
    private const MAX_JSON_DEPTH      = 16;     // Prevents deeply nested JSON DoS
    private const ALLOWED_METHODS     = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'];

    private static string $requestId = '';

    public static function requestId(): string
    {
        if (self::$requestId === '') {
            self::$requestId = bin2hex(random_bytes(8));
        }
        return self::$requestId;
    }

    public static function csrfCookieName(): string
    {
        return Env::isProduction() ? '__Host-aps_csrf' : 'aps_csrf_token';
    }

    public static function sessionCookieName(): string
    {
        return Env::isProduction() ? '__Host-aps_session' : 'aps_session';
    }

    public static function sessionSecret(): string
    {
        $secret = Env::get('SESSION_HMAC_SECRET', Env::get('JWT_SECRET', ''));
        if (strlen($secret) < 32) {
            throw new RuntimeException('SESSION_HMAC_SECRET (or JWT_SECRET) must be at least 32 characters.');
        }
        return $secret;
    }

    public static function csrfSecret(): string
    {
        $secret = Env::get('CSRF_HMAC_SECRET', '');
        if (strlen($secret) >= 32) {
            return $secret;
        }
        // Derive domain-separated key from session secret if separate CSRF secret not yet provisioned
        return hash_hmac('sha256', 'aranayake-ps-csrf-domain-v5-l3', self::sessionSecret());
    }

    public static function sendHeaders(): void
    {
        header_remove('X-Powered-By');
        header('Content-Type: application/json; charset=utf-8');
        header('X-Request-Id: ' . self::requestId());
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: DENY');
        header('Referrer-Policy: strict-origin-when-cross-origin');
        header('Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=()');
        header('Cross-Origin-Opener-Policy: same-origin');
        header('Cross-Origin-Resource-Policy: same-origin');
        header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        header('Pragma: no-cache');

        if (Env::isProduction()) {
            header('Strict-Transport-Security: max-age=31536000; includeSubDomains; preload');
        }

        // Strict CORS allowlist (exact origin match only — never wildcard with credentials)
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

    /**
     * OWASP ASVS v5.0 V4.1: Validate Host header against explicit allowlist.
     */
    public static function validateHostHeader(): void
    {
        $rawHost = strtolower(trim((string) ($_SERVER['HTTP_HOST'] ?? '')));
        // Strip optional :port for comparison
        $host = preg_replace('/:\d+$/', '', $rawHost) ?? $rawHost;

        $configured = Env::get(
            'ALLOWED_HOSTS',
            Env::isProduction()
                ? 'aranayake.ps.gov.lk,www.aranayake.ps.gov.lk'
                : '127.0.0.1,localhost,aranayake.ps.gov.lk,www.aranayake.ps.gov.lk'
        );
        $allowed = array_filter(array_map('trim', explode(',', strtolower($configured))));

        if ($host === '' || !in_array($host, $allowed, true)) {
            self::jsonResponse(['error' => 'Invalid Host header.'], 400);
        }
    }

    /**
     * OWASP ASVS v5.0 V4.1: Reject unexpected HTTP methods.
     */
    public static function validateHttpMethod(string $method): void
    {
        if (!in_array($method, self::ALLOWED_METHODS, true)) {
            header('Allow: ' . implode(', ', self::ALLOWED_METHODS));
            self::jsonResponse(['error' => 'HTTP method not allowed.'], 405);
        }
    }

    public static function jsonResponse(array $payload, int $statusCode = 200): never
    {
        http_response_code($statusCode);
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    /**
     * Safely parses JSON input with strict Content-Type, byte-length cap, and nesting depth cap.
     *
     * @return array<string, mixed>
     */
    public static function getJsonBody(): array
    {
        $contentType = strtolower(trim((string) ($_SERVER['CONTENT_TYPE'] ?? '')));
        // Extract media type before optional ;charset=utf-8
        $mediaType = trim(explode(';', $contentType)[0]);
        if ($mediaType !== 'application/json') {
            self::jsonResponse(['error' => 'Content-Type must be application/json.'], 415);
        }

        $raw = file_get_contents('php://input', false, null, 0, self::MAX_JSON_BODY_BYTES + 1);
        if ($raw === false || strlen($raw) > self::MAX_JSON_BODY_BYTES) {
            self::jsonResponse(['error' => 'Request payload too large.'], 413);
        }

        if ($raw === '') {
            return [];
        }

        try {
            $decoded = json_decode($raw, true, self::MAX_JSON_DEPTH, JSON_THROW_ON_ERROR);
        } catch (JsonException) {
            self::jsonResponse(['error' => 'Invalid or deeply nested JSON payload.'], 400);
        }

        if (!is_array($decoded) || array_is_list($decoded)) {
            self::jsonResponse(['error' => 'JSON body must be an object.'], 400);
        }

        return $decoded;
    }

    /**
     * OWASP ASVS v5.0 V2.2 / V4.2: Reject unexpected keys to prevent mass assignment & parameter pollution.
     *
     * @param array<string, mixed> $body
     * @param list<string>         $allowedKeys
     */
    public static function assertAllowedKeys(array $body, array $allowedKeys): void
    {
        $unexpected = array_diff(array_keys($body), $allowedKeys);
        if (count($unexpected) > 0) {
            self::jsonResponse([
                'error' => 'Request contains unsupported field(s).',
            ], 422);
        }
    }

    /**
     * Rejects unexpected query string parameters on public endpoints.
     *
     * @param list<string> $allowedKeys
     */
    public static function assertAllowedQueryKeys(array $allowedKeys): void
    {
        $unexpected = array_diff(array_keys($_GET), $allowedKeys);
        if (count($unexpected) > 0) {
            self::jsonResponse([
                'error' => 'Unsupported query parameter(s).',
            ], 400);
        }
    }

    /**
     * OWASP ASVS v5.0 V3.5 / V7 L3:
     * Derives a session-bound HMAC-SHA256 CSRF token tied directly to the server-side
     * session hash + session nonce so a cookie-planting attacker cannot forge it.
     */
    public static function deriveCsrfToken(string $sessionTokenHash, string $csrfNonce): string
    {
        $mac = hash_hmac('sha256', $sessionTokenHash . '|' . $csrfNonce, self::csrfSecret());
        return $csrfNonce . '.' . $mac;
    }

    public static function setCsrfCookie(string $csrfToken, int $expiresTimestamp): void
    {
        setcookie(self::csrfCookieName(), $csrfToken, [
            'expires'  => $expiresTimestamp,
            'path'     => '/',
            'secure'   => Env::isProduction(),
            'httponly' => false, // Readable by same-origin SPA to mirror in X-CSRF-Token header
            'samesite' => 'Strict',
        ]);
        $_COOKIE[self::csrfCookieName()] = $csrfToken;
    }

    public static function clearCsrfCookie(): void
    {
        foreach ([self::csrfCookieName(), 'aps_csrf_token', '__Host-aps_csrf'] as $name) {
            setcookie($name, '', [
                'expires'  => time() - 3600,
                'path'     => '/',
                'secure'   => str_starts_with($name, '__Host-') || Env::isProduction(),
                'httponly' => false,
                'samesite' => 'Strict',
            ]);
            unset($_COOKIE[$name]);
        }
    }

    /**
     * Verifies session-bound HMAC CSRF token (cookie == header == server-derived HMAC).
     */
    public static function verifySessionCsrf(string $sessionTokenHash, string $csrfNonce): void
    {
        $cookieToken = (string) ($_COOKIE[self::csrfCookieName()] ?? '');
        $headerToken = (string) ($_SERVER[self::CSRF_HEADER_NAME] ?? '');

        if ($headerToken === '' && function_exists('getallheaders')) {
            foreach (getallheaders() as $name => $val) {
                if (strtolower((string) $name) === 'x-csrf-token') {
                    $headerToken = (string) $val;
                    break;
                }
            }
        }

        $expected = self::deriveCsrfToken($sessionTokenHash, $csrfNonce);

        if (
            $cookieToken === '' ||
            $headerToken === '' ||
            !hash_equals($expected, $headerToken) ||
            !hash_equals($expected, $cookieToken)
        ) {
            self::jsonResponse(['error' => 'Invalid or missing CSRF token.'], 403);
        }
    }

    /**
     * Sanitizes plain text input (strips control chars & HTML tags, enforces UTF-8 & max length).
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
        // Reject null bytes explicitly
        if (str_contains($clean, "\0")) {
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
     * Privacy-preserving keyed SHA-256 hash of client IP.
     */
    public static function clientIpHash(): string
    {
        $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
        return hash_hmac('sha256', 'ip|' . $ip, self::sessionSecret());
    }

    /**
     * Keyed SHA-256 fingerprint of User-Agent for ASVS v5.0 L3 session binding.
     */
    public static function clientUserAgentHash(): string
    {
        $ua = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? 'unknown'), 0, 512);
        return hash_hmac('sha256', 'ua|' . $ua, self::sessionSecret());
    }

    /**
     * Human-readable sanitized browser/OS label for Active Sessions display (no raw untrusted strings).
     */
    public static function clientUserAgentLabel(): string
    {
        $ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
        $browser = 'Browser';
        if (str_contains($ua, 'Edg/')) {
            $browser = 'Microsoft Edge';
        } elseif (str_contains($ua, 'Chrome/') && !str_contains($ua, 'Chromium')) {
            $browser = 'Google Chrome';
        } elseif (str_contains($ua, 'Firefox/')) {
            $browser = 'Mozilla Firefox';
        } elseif (str_contains($ua, 'Safari/') && !str_contains($ua, 'Chrome/')) {
            $browser = 'Apple Safari';
        } elseif (str_contains($ua, 'curl')) {
            $browser = 'CLI / cURL';
        }

        $os = 'Unknown OS';
        if (str_contains($ua, 'Windows')) {
            $os = 'Windows';
        } elseif (str_contains($ua, 'Android')) {
            $os = 'Android';
        } elseif (str_contains($ua, 'iPhone') || str_contains($ua, 'iPad')) {
            $os = 'iOS';
        } elseif (str_contains($ua, 'Mac OS')) {
            $os = 'macOS';
        } elseif (str_contains($ua, 'Linux')) {
            $os = 'Linux';
        }

        return "{$browser} on {$os}";
    }

    /**
     * OWASP ASVS v5.0 V2.4: Global database-backed rate limiter for all API actions.
     */
    public static function enforceRateLimit(
        string $action,
        int $maxHits,
        int $windowSeconds,
        string $subjectKey = ''
    ): void {
        $ip        = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
        $bucketKey = hash_hmac('sha256', $action . '|' . $ip . '|' . $subjectKey, self::sessionSecret());

        $stmt = Database::query(
            'SELECT COUNT(*) AS cnt FROM api_rate_limits
             WHERE bucket_key = :bucket_key AND action = :action AND hit_at >= DATE_SUB(NOW(), INTERVAL :window SECOND)',
            [
                'bucket_key' => $bucketKey,
                'action'     => $action,
                'window'     => $windowSeconds,
            ]
        );
        $count = (int) (($stmt->fetch())['cnt'] ?? 0);

        if ($count >= $maxHits) {
            header('Retry-After: ' . $windowSeconds);
            self::jsonResponse([
                'error' => 'Too many requests. Please slow down and try again shortly.',
            ], 429);
        }

        Database::query(
            'INSERT INTO api_rate_limits (bucket_key, action, hit_at) VALUES (:bucket_key, :action, NOW())',
            [
                'bucket_key' => $bucketKey,
                'action'     => $action,
            ]
        );

        // Probabilistic cleanup of stale rate-limit records older than 2 hours
        if (random_int(1, 50) === 1) {
            Database::query(
                'DELETE FROM api_rate_limits WHERE hit_at < DATE_SUB(NOW(), INTERVAL 2 HOUR)'
            );
        }
    }

    public static function isRateLimited(string $username): bool
    {
        $maxAttempts = Env::getInt('RATE_LIMIT_MAX_ATTEMPTS', 5);
        $windowMins  = Env::getInt('RATE_LIMIT_WINDOW_MINUTES', 15);
        $ipHash      = self::clientIpHash();

        $stmt = Database::query(
            'SELECT COUNT(*) AS cnt FROM login_attempts
             WHERE (ip_hash = :ip_hash OR username = :username)
               AND attempted_at >= DATE_SUB(NOW(), INTERVAL :window MINUTE)',
            [
                'ip_hash'  => $ipHash,
                'username' => $username,
                'window'   => $windowMins,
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
