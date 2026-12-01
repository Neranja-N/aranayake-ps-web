<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';

final class AuthController
{
    public static function login(): never
    {
        $body     = Security::getJsonBody();
        $username = Security::cleanString($body['username'] ?? '', 60);
        $password = is_string($body['password'] ?? null) ? $body['password'] : '';

        if ($username === '' || $password === '' || strlen($password) > 128) {
            Security::jsonResponse(['error' => 'Username and password are required.'], 400);
        }

        if (Security::isRateLimited($username)) {
            Security::jsonResponse([
                'error' => 'Too many failed login attempts. Please wait 15 minutes and try again.',
            ], 429);
        }

        $stmt = Database::query(
            'SELECT id, username, full_name, email, password_hash, role, is_active FROM admin_users WHERE username = :username LIMIT 1',
            ['username' => $username]
        );
        $user = $stmt->fetch();

        // Constant-time timing protection even when username does not exist
        $dummyHash = '$2y$12$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ01234';
        $hashToCheck = is_array($user) ? (string) $user['password_hash'] : $dummyHash;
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

        AuthMiddleware::issueSession((int) $user['id'], (string) $user['username'], (string) $user['role']);
        $csrfToken = Security::issueCsrfToken(true);

        Security::jsonResponse([
            'user' => [
                'id'        => (int) $user['id'],
                'username'  => (string) $user['username'],
                'full_name' => (string) $user['full_name'],
                'email'     => (string) $user['email'],
                'role'      => (string) $user['role'],
            ],
            'csrfToken' => $csrfToken,
        ]);
    }

    public static function logout(): never
    {
        Security::verifyCsrf();
        AuthMiddleware::clearSession();
        Security::jsonResponse(['message' => 'Signed out successfully.']);
    }

    public static function me(): never
    {
        $user = AuthMiddleware::requireAuth();
        $csrfToken = Security::issueCsrfToken();
        Security::jsonResponse([
            'user'      => $user,
            'csrfToken' => $csrfToken,
        ]);
    }
}
