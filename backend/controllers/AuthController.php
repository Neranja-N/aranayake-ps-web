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

    /** @var list<string> Common / leaked / setup passwords rejected under ASVS v5.0 V6.2 */
    private const BLOCKED_PASSWORDS = [
        'password1234',
        'password12345',
        '123456789012',
        'qwerty123456',
        'admin1234567',
        'administrator',
        'aranayake@2026!',
        'aranayake1234',
        'aranayakeps123',
        'srilanka1234',
        'letmein12345',
        'welcome12345',
    ];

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

    /**
     * OWASP ASVS v5.0 Level 3 (V6.2 + V7.4.1):
     * Authenticated password change with current-password re-authentication,
     * 12-128 char passphrase policy, Argon2id re-hashing, full revocation of
     * all other sessions, and fresh session + CSRF rotation for current device.
     */
    public static function changePassword(): never
    {
        $ctx = AuthMiddleware::requireAuthAndCsrf();
        Security::enforceRateLimit('auth_change_password', 5, 900, (string) $ctx['id']);

        $body = Security::getJsonBody();
        Security::assertAllowedKeys($body, ['current_password', 'new_password', 'confirm_password']);

        $currentPassword = is_string($body['current_password'] ?? null) ? $body['current_password'] : '';
        $newPassword     = is_string($body['new_password'] ?? null) ? $body['new_password'] : '';
        $confirmPassword = is_string($body['confirm_password'] ?? null) ? $body['confirm_password'] : '';

        if ($currentPassword === '' || $newPassword === '' || $confirmPassword === '') {
            Security::jsonResponse(['error' => 'Current password, new password, and confirmation are required.'], 422);
        }

        if (strlen($currentPassword) > 128) {
            Security::jsonResponse(['error' => 'Current password is invalid.'], 401);
        }

        $newLen = mb_strlen($newPassword, 'UTF-8');
        if ($newLen < 12 || $newLen > 128) {
            Security::jsonResponse([
                'error' => 'New password must be between 12 and 128 characters (spaces & passphrases are supported).',
            ], 422);
        }

        if (!hash_equals($newPassword, $confirmPassword)) {
            Security::jsonResponse(['error' => 'New password and confirmation do not match.'], 422);
        }

        if (hash_equals($currentPassword, $newPassword)) {
            Security::jsonResponse(['error' => 'New password must be different from your current password.'], 422);
        }

        $lowerNew = mb_strtolower(trim($newPassword), 'UTF-8');
        if (in_array($lowerNew, self::BLOCKED_PASSWORDS, true)) {
            Security::jsonResponse([
                'error' => 'This password is too common or previously exposed. Please choose a unique passphrase.',
            ], 422);
        }

        $lowerUser = mb_strtolower($ctx['username'], 'UTF-8');
        $emailLocal = mb_strtolower(explode('@', $ctx['email'])[0] ?? '', 'UTF-8');
        if (
            ($lowerUser !== '' && str_contains($lowerNew, $lowerUser)) ||
            (strlen($emailLocal) >= 4 && str_contains($lowerNew, $emailLocal))
        ) {
            Security::jsonResponse([
                'error' => 'New password must not contain your username or email address.',
            ], 422);
        }

        // Re-verify current password against stored hash (step-up re-authentication)
        $stmt = Database::query(
            'SELECT password_hash FROM admin_users WHERE id = :id AND is_active = 1 LIMIT 1',
            ['id' => $ctx['id']]
        );
        $row = $stmt->fetch();

        if (!is_array($row) || !password_verify($currentPassword, (string) $row['password_hash'])) {
            Security::jsonResponse(['error' => 'Current password is incorrect.'], 401);
        }

        // Hash with Argon2id (OWASP recommended parameters)
        $newHash = password_hash($newPassword, PASSWORD_ARGON2ID, [
            'memory_cost' => 65536,
            'time_cost'   => 4,
            'threads'     => 1,
        ]);

        Database::query(
            'UPDATE admin_users SET password_hash = :hash WHERE id = :id',
            [
                'hash' => $newHash,
                'id'   => $ctx['id'],
            ]
        );

        // Revoke ALL existing sessions across all devices, then issue a fresh session for this browser
        $revoked = AuthMiddleware::revokeAllUserSessions($ctx['id']);
        $session = AuthMiddleware::issueSession($ctx['id']);

        Security::jsonResponse([
            'message'         => 'Password updated securely. All other sessions have been signed out.',
            'revokedSessions' => $revoked,
            'csrfToken'       => $session['csrf_token'],
            'session'         => [
                'id'                   => $session['session_id'],
                'expires_at'           => $session['expires_at'],
                'idle_timeout_seconds' => $session['idle_timeout_seconds'],
            ],
        ]);
    }
}
