<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/env.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../config/database.php';

/**
 * Stateless HMAC-SHA256 JWT authentication stored exclusively in an
 * HttpOnly, Secure, SameSite=Strict cookie (immune to XSS token exfiltration).
 */
final class AuthMiddleware
{
    public const COOKIE_NAME = 'aps_auth_session';

    private static function base64UrlEncode(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function base64UrlDecode(string $data): string|false
    {
        $remainder = strlen($data) % 4;
        if ($remainder > 0) {
            $data .= str_repeat('=', 4 - $remainder);
        }
        return base64_decode(strtr($data, '-_', '+/'), true);
    }

    public static function issueSession(int $userId, string $username, string $role): void
    {
        $secret = Env::get('JWT_SECRET', '');
        if (strlen($secret) < 32) {
            throw new RuntimeException('JWT_SECRET must be configured with at least 32 characters.');
        }

        $now = time();
        $ttl = Env::getInt('JWT_TTL_SECONDS', 28800);

        $header  = self::base64UrlEncode((string) json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        $payload = self::base64UrlEncode((string) json_encode([
            'sub'      => $userId,
            'username' => $username,
            'role'     => $role,
            'iat'      => $now,
            'exp'      => $now + $ttl,
        ]));

        $signature = self::base64UrlEncode(hash_hmac('sha256', "{$header}.{$payload}", $secret, true));
        $token     = "{$header}.{$payload}.{$signature}";

        setcookie(self::COOKIE_NAME, $token, [
            'expires'  => $now + $ttl,
            'path'     => '/',
            'secure'   => Env::isProduction(),
            'httponly' => true,
            'samesite' => 'Strict',
        ]);
    }

    public static function clearSession(): void
    {
        setcookie(self::COOKIE_NAME, '', [
            'expires'  => time() - 3600,
            'path'     => '/',
            'secure'   => Env::isProduction(),
            'httponly' => true,
            'samesite' => 'Strict',
        ]);
    }

    /**
     * Verifies session cookie and returns active user record from MySQL.
     *
     * @return array{id: int, username: string, full_name: string, email: string, role: string}
     */
    public static function requireAuth(): array
    {
        $token = $_COOKIE[self::COOKIE_NAME] ?? '';
        if ($token === '') {
            Security::jsonResponse(['error' => 'Authentication required.'], 401);
        }

        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            Security::jsonResponse(['error' => 'Invalid session token.'], 401);
        }

        [$header, $payload, $sig] = $parts;
        $secret = Env::get('JWT_SECRET', '');
        $expectedSig = self::base64UrlEncode(hash_hmac('sha256', "{$header}.{$payload}", $secret, true));

        if (!hash_equals($expectedSig, $sig)) {
            Security::jsonResponse(['error' => 'Session signature invalid.'], 401);
        }

        $decodedJson = self::base64UrlDecode($payload);
        $claims = $decodedJson !== false ? json_decode($decodedJson, true) : null;
        if (!is_array($claims) || ($claims['exp'] ?? 0) < time() || !isset($claims['sub'])) {
            Security::jsonResponse(['error' => 'Session expired.'], 401);
        }

        // Re-verify user is still active in database (instant revocation support)
        $stmt = Database::query(
            'SELECT id, username, full_name, email, role FROM admin_users WHERE id = :id AND is_active = 1 LIMIT 1',
            ['id' => (int) $claims['sub']]
        );
        $user = $stmt->fetch();

        if (!is_array($user)) {
            self::clearSession();
            Security::jsonResponse(['error' => 'Account disabled or not found.'], 401);
        }

        return [
            'id'        => (int) $user['id'],
            'username'  => (string) $user['username'],
            'full_name' => (string) $user['full_name'],
            'email'     => (string) $user['email'],
            'role'      => (string) $user['role'],
        ];
    }
}
