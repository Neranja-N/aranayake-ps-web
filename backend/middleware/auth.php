<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/env.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../config/database.php';

/**
 * OWASP ASVS v5.0 Level 3 Server-Side Opaque Session Middleware (V7)
 *
 * Defenses:
 *  - 256-bit cryptographically random opaque session tokens (never JWT in browser)
 *  - Only keyed SHA-256 token hash is persisted in `admin_sessions` (never raw token)
 *  - True server-side instant revocation on logout, logout-all, or compromise detection
 *  - Strict 15-minute idle timeout + 4-hour absolute session lifetime
 *  - User-Agent binding check (auto-revokes session on anomaly)
 *  - Max concurrent active sessions per user (oldest auto-revoked)
 *  - __Host- cookie prefix in production HTTPS (HttpOnly, Secure, SameSite=Strict, Path=/)
 */
final class AuthMiddleware
{
    public static function idleTimeoutSeconds(): int
    {
        return max(300, min(3600, Env::getInt('SESSION_IDLE_TIMEOUT_SECONDS', 900))); // Default 15 min
    }

    public static function absoluteTimeoutSeconds(): int
    {
        return max(1800, min(43200, Env::getInt('SESSION_ABSOLUTE_TIMEOUT_SECONDS', 14400))); // Default 4 hours
    }

    public static function maxConcurrentSessions(): int
    {
        return max(1, min(10, Env::getInt('SESSION_MAX_CONCURRENT', 3)));
    }

    private static function hashToken(string $rawToken): string
    {
        return hash_hmac('sha256', 'session|' . $rawToken, Security::sessionSecret());
    }

    private static function setSessionCookie(string $rawToken, int $expiresTimestamp): void
    {
        setcookie(Security::sessionCookieName(), $rawToken, [
            'expires'  => $expiresTimestamp,
            'path'     => '/',
            'secure'   => Env::isProduction(),
            'httponly' => true,
            'samesite' => 'Strict',
        ]);
        $_COOKIE[Security::sessionCookieName()] = $rawToken;
    }

    public static function clearSessionCookies(): void
    {
        foreach ([Security::sessionCookieName(), 'aps_session', '__Host-aps_session', 'aps_auth_session'] as $name) {
            setcookie($name, '', [
                'expires'  => time() - 3600,
                'path'     => '/',
                'secure'   => str_starts_with($name, '__Host-') || Env::isProduction(),
                'httponly' => true,
                'samesite' => 'Strict',
            ]);
            unset($_COOKIE[$name]);
        }
        Security::clearCsrfCookie();
    }

    /**
     * Issues a fresh server-side opaque session + session-bound HMAC CSRF token.
     *
     * @return array{session_id: int, csrf_token: string, expires_at: string, idle_timeout_seconds: int}
     */
    public static function issueSession(int $userId): array
    {
        // Session fixation defense: revoke any pre-existing session token presented by the client
        $priorToken = (string) ($_COOKIE[Security::sessionCookieName()] ?? '');
        if ($priorToken !== '' && preg_match('/^[a-f0-9]{64}$/', $priorToken)) {
            Database::query(
                'UPDATE admin_sessions SET revoked_at = NOW() WHERE token_hash = :hash AND revoked_at IS NULL',
                ['hash' => self::hashToken($priorToken)]
            );
        }

        $rawToken   = bin2hex(random_bytes(32)); // 256 bits of CSPRNG entropy
        $tokenHash  = self::hashToken($rawToken);
        $csrfNonce  = bin2hex(random_bytes(16)); // 128 bits of CSPRNG entropy
        $absTtl     = self::absoluteTimeoutSeconds();
        $expiresTs  = time() + $absTtl;

        Database::query(
            'INSERT INTO admin_sessions
             (user_id, token_hash, csrf_nonce, ip_hash, ua_hash, user_agent_label, created_at, last_seen_at, expires_at)
             VALUES
             (:user_id, :token_hash, :csrf_nonce, :ip_hash, :ua_hash, :ua_label, NOW(), NOW(), DATE_ADD(NOW(), INTERVAL :abs_ttl SECOND))',
            [
                'user_id'    => $userId,
                'token_hash' => $tokenHash,
                'csrf_nonce' => $csrfNonce,
                'ip_hash'    => Security::clientIpHash(),
                'ua_hash'    => Security::clientUserAgentHash(),
                'ua_label'   => Security::clientUserAgentLabel(),
                'abs_ttl'    => $absTtl,
            ]
        );

        $sessionId = (int) Database::connection()->lastInsertId();
        $expRow    = Database::query('SELECT expires_at FROM admin_sessions WHERE id = :id LIMIT 1', ['id' => $sessionId])->fetch();
        $expiresSql = is_array($expRow) ? (string) $expRow['expires_at'] : date('Y-m-d H:i:s', $expiresTs);

        // Enforce max concurrent sessions per user (revoke oldest active sessions beyond limit)
        self::enforceConcurrentLimit($userId);

        self::setSessionCookie($rawToken, $expiresTs);
        $csrfToken = Security::deriveCsrfToken($tokenHash, $csrfNonce);
        Security::setCsrfCookie($csrfToken, $expiresTs);

        return [
            'session_id'           => $sessionId,
            'csrf_token'           => $csrfToken,
            'expires_at'           => $expiresSql,
            'idle_timeout_seconds' => self::idleTimeoutSeconds(),
        ];
    }

    private static function enforceConcurrentLimit(int $userId): void
    {
        $max = self::maxConcurrentSessions();
        $stmt = Database::query(
            'SELECT id FROM admin_sessions
             WHERE user_id = :uid AND revoked_at IS NULL AND expires_at > NOW()
             ORDER BY created_at DESC, id DESC',
            ['uid' => $userId]
        );
        $rows = $stmt->fetchAll();
        if (count($rows) <= $max) {
            return;
        }
        $toRevoke = array_slice($rows, $max);
        foreach ($toRevoke as $row) {
            Database::query(
                'UPDATE admin_sessions SET revoked_at = NOW() WHERE id = :id',
                ['id' => (int) $row['id']]
            );
        }
    }

    /**
     * Authenticates the server-side opaque session cookie, enforces idle + absolute timeouts
     * and User-Agent binding, and returns authenticated user + session context.
     *
     * @return array{
     *   id: int,
     *   username: string,
     *   full_name: string,
     *   email: string,
     *   role: string,
     *   session_id: int,
     *   token_hash: string,
     *   csrf_nonce: string,
     *   expires_at: string,
     *   idle_timeout_seconds: int
     * }
     */
    public static function requireAuth(): array
    {
        $rawToken = (string) ($_COOKIE[Security::sessionCookieName()] ?? '');
        if ($rawToken === '' || !preg_match('/^[a-f0-9]{64}$/', $rawToken)) {
            Security::jsonResponse(['error' => 'Authentication required.'], 401);
        }

        $tokenHash = self::hashToken($rawToken);

        $stmt = Database::query(
            'SELECT s.id AS session_id, s.token_hash, s.csrf_nonce, s.ua_hash,
                    s.last_seen_at, s.expires_at,
                    TIMESTAMPDIFF(SECOND, s.last_seen_at, NOW()) AS idle_seconds,
                    TIMESTAMPDIFF(SECOND, NOW(), s.expires_at) AS remaining_seconds,
                    u.id AS user_id, u.username, u.full_name, u.email, u.role, u.is_active
             FROM admin_sessions s
             INNER JOIN admin_users u ON u.id = s.user_id
             WHERE s.token_hash = :token_hash AND s.revoked_at IS NULL
             LIMIT 1',
            ['token_hash' => $tokenHash]
        );
        $row = $stmt->fetch();

        if (!is_array($row)) {
            self::clearSessionCookies();
            Security::jsonResponse(['error' => 'Session expired or revoked.'], 401);
        }

        $sessionId = (int) $row['session_id'];
        $idleLimit = self::idleTimeoutSeconds();
        $idleSecs  = (int) $row['idle_seconds'];
        $remSecs   = (int) $row['remaining_seconds'];

        // 1. Account active check
        if ((int) $row['is_active'] !== 1) {
            self::revokeBySessionId($sessionId);
            self::clearSessionCookies();
            Security::jsonResponse(['error' => 'Account disabled.'], 401);
        }

        // 2. Absolute lifetime check (ASVS v5.0 V7.3.2 — evaluated strictly on DB clock)
        if ($remSecs <= 0) {
            self::revokeBySessionId($sessionId);
            self::clearSessionCookies();
            Security::jsonResponse(['error' => 'Session expired. Please sign in again.'], 401);
        }

        // 3. Idle timeout check (ASVS v5.0 V7.3.1 — 15 min on DB clock)
        if ($idleSecs > $idleLimit) {
            self::revokeBySessionId($sessionId);
            self::clearSessionCookies();
            Security::jsonResponse(['error' => 'Session timed out due to inactivity. Please sign in again.'], 401);
        }

        // 4. User-Agent binding check (ASVS v5.0 L3 anomaly / hijack defense)
        if (!hash_equals((string) $row['ua_hash'], Security::clientUserAgentHash())) {
            self::revokeBySessionId($sessionId);
            self::clearSessionCookies();
            Security::jsonResponse(['error' => 'Session invalidated due to client mismatch.'], 401);
        }

        // Refresh last_seen_at at most once every 30s to keep idle tracking accurate & fast
        if ($idleSecs >= 30) {
            Database::query(
                'UPDATE admin_sessions SET last_seen_at = NOW() WHERE id = :id',
                ['id' => $sessionId]
            );
        }

        return [
            'id'                   => (int) $row['user_id'],
            'username'             => (string) $row['username'],
            'full_name'            => (string) $row['full_name'],
            'email'                => (string) $row['email'],
            'role'                 => (string) $row['role'],
            'session_id'           => $sessionId,
            'token_hash'           => (string) $row['token_hash'],
            'csrf_nonce'           => (string) $row['csrf_nonce'],
            'expires_at'           => (string) $row['expires_at'],
            'idle_timeout_seconds' => $idleLimit,
        ];
    }

    /**
     * Convenience wrapper: authenticates session AND verifies session-bound HMAC CSRF token
     * for every state-changing endpoint (POST/PUT/DELETE).
     *
     * @return array{
     *   id: int, username: string, full_name: string, email: string, role: string,
     *   session_id: int, token_hash: string, csrf_nonce: string, expires_at: string, idle_timeout_seconds: int
     * }
     */
    public static function requireAuthAndCsrf(): array
    {
        $ctx = self::requireAuth();
        Security::verifySessionCsrf($ctx['token_hash'], $ctx['csrf_nonce']);
        return $ctx;
    }

    public static function revokeBySessionId(int $sessionId): void
    {
        Database::query(
            'UPDATE admin_sessions SET revoked_at = NOW() WHERE id = :id AND revoked_at IS NULL',
            ['id' => $sessionId]
        );
    }

    public static function revokeAllUserSessions(int $userId): int
    {
        $stmt = Database::query(
            'UPDATE admin_sessions SET revoked_at = NOW() WHERE user_id = :uid AND revoked_at IS NULL',
            ['uid' => $userId]
        );
        return $stmt->rowCount();
    }

    /**
     * Lists active non-expired sessions for the authenticated user (zero sensitive hashes exposed).
     *
     * @return list<array<string, mixed>>
     */
    public static function listActiveSessions(int $userId, int $currentSessionId): array
    {
        $idleLimit = self::idleTimeoutSeconds();
        $stmt = Database::query(
            'SELECT id, user_agent_label, created_at, last_seen_at, expires_at
             FROM admin_sessions
             WHERE user_id = :uid
               AND revoked_at IS NULL
               AND expires_at > NOW()
               AND last_seen_at >= DATE_SUB(NOW(), INTERVAL :idle SECOND)
             ORDER BY last_seen_at DESC',
            [
                'uid'  => $userId,
                'idle' => $idleLimit,
            ]
        );

        $result = [];
        foreach ($stmt->fetchAll() as $row) {
            $sid = (int) $row['id'];
            $result[] = [
                'id'               => $sid,
                'device'           => (string) $row['user_agent_label'],
                'created_at'       => (string) $row['created_at'],
                'last_seen_at'     => (string) $row['last_seen_at'],
                'expires_at'       => (string) $row['expires_at'],
                'is_current'       => $sid === $currentSessionId,
            ];
        }
        return $result;
    }
}
