<?php
declare(strict_types=1);

/**
 * CLI-only utility to create an authorized staff admin user with Argon2id hashing.
 * Usage on Hostinger SSH (or local terminal):
 *   php backend/cli/create_admin.php <username> <email> "<Full Name>" "<StrongPassword>"
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('CLI only.');
}

require_once dirname(__DIR__) . '/config/env.php';
require_once dirname(__DIR__) . '/config/database.php';

Env::load();

if ($argc < 5) {
    fwrite(STDERR, "Usage: php create_admin.php <username> <email> \"<Full Name>\" \"<Password>\"\n");
    exit(1);
}

$username = trim($argv[1]);
$email    = trim($argv[2]);
$fullName = trim($argv[3]);
$password = $argv[4];

if (strlen($password) < 12) {
    fwrite(STDERR, "Error: Password must be at least 12 characters long.\n");
    exit(1);
}

$algo = defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_BCRYPT;
$hash = password_hash($password, $algo);

Database::query(
    'INSERT INTO admin_users (username, full_name, email, password_hash, role, is_active)
     VALUES (:username, :full_name, :email, :password_hash, :role, 1)',
    [
        'username'      => $username,
        'full_name'     => $fullName,
        'email'         => $email,
        'password_hash' => $hash,
        'role'          => 'admin',
    ]
);

echo "Admin user '{$username}' created successfully with " . ($algo === PASSWORD_ARGON2ID ? 'Argon2id' : 'Bcrypt') . " hash.\n";
