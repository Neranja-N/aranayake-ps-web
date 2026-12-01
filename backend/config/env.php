<?php
declare(strict_types=1);

/**
 * Loads environment variables from `.env` stored securely outside `public_html`.
 * Search order:
 *   1. Two levels above API dir (Hostinger domain root: /domains/aranayake.ps.gov.lk/.env)
 *   2. One level above backend/public (local development: backend/.env)
 */
final class Env
{
    private static bool $loaded = false;
    /** @var array<string, string> */
    private static array $values = [];

    public static function load(): void
    {
        if (self::$loaded) {
            return;
        }
        self::$loaded = true;

        $candidates = [
            dirname(__DIR__, 3) . DIRECTORY_SEPARATOR . '.env', // Hostinger outside public_html
            dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.env', // Sibling outside api/
            dirname(__DIR__, 1) . DIRECTORY_SEPARATOR . '.env', // Local backend/.env
        ];

        foreach ($candidates as $path) {
            if (is_file($path) && is_readable($path)) {
                $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                if ($lines === false) {
                    continue;
                }
                foreach ($lines as $line) {
                    $trimmed = trim($line);
                    if ($trimmed === '' || str_starts_with($trimmed, '#')) {
                        continue;
                    }
                    $eqPos = strpos($trimmed, '=');
                    if ($eqPos === false) {
                        continue;
                    }
                    $key = trim(substr($trimmed, 0, $eqPos));
                    $val = trim(substr($trimmed, $eqPos + 1));
                    // Strip matching quotes
                    if (
                        (str_starts_with($val, '"') && str_ends_with($val, '"')) ||
                        (str_starts_with($val, "'") && str_ends_with($val, "'"))
                    ) {
                        $val = substr($val, 1, -1);
                    }
                    self::$values[$key] = $val;
                }
                break;
            }
        }
    }

    public static function get(string $key, string $default = ''): string
    {
        self::load();
        if (array_key_exists($key, self::$values)) {
            return self::$values[$key];
        }
        $envVal = getenv($key);
        return $envVal !== false ? (string) $envVal : $default;
    }

    public static function getInt(string $key, int $default): int
    {
        $raw = self::get($key, (string) $default);
        return is_numeric($raw) ? (int) $raw : $default;
    }

    public static function isProduction(): bool
    {
        return strtolower(self::get('APP_ENV', 'production')) === 'production';
    }
}
