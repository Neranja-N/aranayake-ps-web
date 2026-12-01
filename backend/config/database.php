<?php
declare(strict_types=1);

require_once __DIR__ . '/env.php';

/**
 * Hardened PDO MySQL Connection Wrapper.
 *
 * SQL Injection Defenses enforced here:
 *  1. PDO::ATTR_EMULATE_PREPARES => false  (forces native MySQL server-side
 *     prepared statements; user data is NEVER interpolated into SQL strings).
 *  2. Explicit utf8mb4 charset in DSN (prevents GBK/multibyte escape attacks).
 *  3. PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION (prevents silent query failures).
 *  4. SQL_MODE set to STRICT_TRANS_TABLES, NO_ENGINE_SUBSTITUTION.
 */
final class Database
{
    private static ?PDO $pdo = null;

    public static function connection(): PDO
    {
        if (self::$pdo instanceof PDO) {
            return self::$pdo;
        }

        $host = Env::get('DB_HOST', '127.0.0.1');
        $port = Env::getInt('DB_PORT', 3306);
        $name = Env::get('DB_NAME', '');
        $user = Env::get('DB_USER', '');
        $pass = Env::get('DB_PASS', '');

        if ($name === '' || $user === '') {
            throw new RuntimeException('Database configuration is missing.');
        }

        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $host, $port, $name);

        self::$pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::ATTR_STRINGIFY_FETCHES  => false,
            PDO::ATTR_TIMEOUT            => 3,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci, SESSION sql_mode='STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'",
        ]);

        return self::$pdo;
    }

    /**
     * Execute a strictly parameterized query with explicit PDO parameter types.
     *
     * @param array<string, mixed> $params
     */
    public static function query(string $sql, array $params = []): PDOStatement
    {
        $stmt = self::connection()->prepare($sql);
        foreach ($params as $key => $value) {
            $paramName = str_starts_with($key, ':') ? $key : ':' . $key;
            if (is_int($value)) {
                $stmt->bindValue($paramName, $value, PDO::PARAM_INT);
            } elseif (is_bool($value)) {
                $stmt->bindValue($paramName, $value ? 1 : 0, PDO::PARAM_INT);
            } elseif ($value === null) {
                $stmt->bindValue($paramName, null, PDO::PARAM_NULL);
            } else {
                $stmt->bindValue($paramName, (string) $value, PDO::PARAM_STR);
            }
        }
        $stmt->execute();
        return $stmt;
    }
}
