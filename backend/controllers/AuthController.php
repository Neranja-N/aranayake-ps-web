<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../middleware/authorization.php';

final class AuthController
{
    // Real Argon2id dummy hash so non-existent usernames take identical verification time
    private const DUMMY_ARGON2ID_HASH = '$argon2id$v=19$m=65536,t=4,p=1$Y29uc3RhbnR0aW1lZHVtbXk$7G2j1k6m9n0p2q4r6s8t0u2v4w6x8y0z2A4B6C8D0E2';

    public static function login(): never
    {
        Security::enforceRateLimit('auth_login', 15, 900);

        $body = Security::getJsonBody();
        Security::assertAllowedKeys($body, ['username', 'password']);

        $username = Security::cleanString($body['username'] ?? '', 60);
        $password = is_string($body['password'] ?? null) ? $body['password'] : '';

        if ($username === '' || $password === '' || strlen($password) > 128) {
            Security::jsonResponse(['error' => 'Username and password are required.'], 400);
        }

        if (Security::isRateLimited($username)) {
            header('Retry-After: ' . (Env::getInt('RATE_LIMIT_WINDOW_MINUTES', 15) * 60));
            Security::jsonResponse([
                'error' => 'Too many failed login attempts. Please wait 15 minutes and try again.',
            ], 429);
        }

        $stmt = Database::query(
            'SELECT id, username, full_name, email, password_hash, role, is_active FROM admin_users WHERE username = :username LIMIT 1',
            ['username' => $username]
        );
        $user = $stmt->fetch();

        // Constant-time Argon2id verification even when username does not exist
        $hashToCheck   = is_array($user) ? (string) $user['password_hash'] : self::DUMMY_ARGON2ID_HASH;
        $validPassword = password_verify($password, $hashToCheck);

        if (!is_array($user) || !$validPassword || (int) $user['is_active'] !== 1) {
            Security::recordFailedLogin($username);
            Security::jsonResponse(['error' => 'Invalid username or password.'], 401);
        }

        Security::clearFailedLogins($username);

        Database::query(
            'UPDATE admin_users SET last_login_at = NOW() WHERE id = :id',
            ['id' => (int) $user['id']]
        );

        $session = AuthMiddleware::issueSession((int) $user['id']);
        $role    = (string) $user['role'];

        Security::jsonResponse([
            'user' => [
                'id'          => (int) $user['id'],
                'username'    => (string) $user['username'],
                'full_name'   => (string) $user['full_name'],
                'email'       => (string) $user['email'],
                'role'        => $role,
                'permissions' => Authorization::permissionsForRole($role),
            ],
            'csrfToken' => $session['csrf_token'],
            'session'   => [
                'id'                   => $session['session_id'],
                'expires_at'           => $session['expires_at'],
                'idle_timeout_seconds' => $session['idle_timeout_seconds'],
            ],
        ]);
    }

    public static function logout(): never
    {
        $ctx = AuthMiddleware::requireAuthAndCsrf();
        AuthMiddleware::revokeBySessionId($ctx['session_id']);
        AuthMiddleware::clearSessionCookies();
        Security::jsonResponse(['message' => 'Signed out and session revoked.']);
    }

    /**
     * OWASP ASVS v5.0 V7.4.2 L3: Revoke ALL active sessions across all devices for this user.
     */
    public static function logoutAll(): never
    {
        $ctx     = AuthMiddleware::requireAuthAndCsrf();
        $revoked = AuthMiddleware::revokeAllUserSessions($ctx['id']);
        AuthMiddleware::clearSessionCookies();
        Security::jsonResponse([
            'message'         => 'All active sessions have been revoked.',
            'revokedSessions' => $revoked,
        ]);
    }

    public static function me(): never
    {
        $ctx       = AuthMiddleware::requireAuth();
        $csrfToken = Security::deriveCsrfToken($ctx['token_hash'], $ctx['csrf_nonce']);
        $expiresTs = strtotime($ctx['expires_at']) ?: (time() + AuthMiddleware::absoluteTimeoutSeconds());
        Security::setCsrfCookie($csrfToken, $expiresTs);

        Security::jsonResponse([
            'user' => [
                'id'          => $ctx['id'],
                'username'    => $ctx['username'],
                'full_name'   => $ctx['full_name'],
                'email'       => $ctx['email'],
                'role'        => $ctx['role'],
                'permissions' => Authorization::permissionsForRole($ctx['role']),
            ],
            'csrfToken' => $csrfToken,
            'session'   => [
                'id'                   => $ctx['session_id'],
                'expires_at'           => $ctx['expires_at'],
                'idle_timeout_seconds' => $ctx['idle_timeout_seconds'],
            ],
        ]);
    }

    /**
     * OWASP ASVS v5.0 V7.4: List active sessions for the current user.
     */
    public static function listSessions(): never
    {
        $ctx = AuthMiddleware::requireAuth();
        Authorization::requirePermission($ctx, 'sessions:manage_own');
        $sessions = AuthMiddleware::listActiveSessions($ctx['id'], $ctx['session_id']);
        Security::jsonResponse(['sessions' => $sessions]);
    }

    /**
     * OWASP ASVS v5.0 V7.4 + V8.2: Revoke a specific session belonging strictly to the current user.
     */
    public static function revokeSession(int $sessionId): never
    {
        $ctx = AuthMiddleware::requireAuthAndCsrf();
        Authorization::requirePermission($ctx, 'sessions:manage_own');

        if ($sessionId <= 0) {
            Security::jsonResponse(['error' => 'Invalid session ID.'], 400);
        }

        // Strict object-level scoping: user can ONLY revoke their own sessions
        $stmt = Database::query(
            'UPDATE admin_sessions SET revoked_at = NOW() WHERE id = :sid AND user_id = :uid AND revoked_at IS NULL',
            [
                'sid' => $sessionId,
                'uid' => $ctx['id'],
            ]
        );

        if ($stmt->rowCount() === 0) {
            Security::jsonResponse(['error' => 'Session not found.'], 404);
        }

        if ($sessionId === $ctx['session_id']) {
            AuthMiddleware::clearSessionCookies();
        }

        Security::jsonResponse(['message' => 'Session revoked.']);
    }
}
