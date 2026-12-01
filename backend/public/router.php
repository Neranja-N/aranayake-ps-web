<?php
declare(strict_types=1);

/**
 * Local development router for `php -S 127.0.0.1:8000 -t backend/public backend/public/router.php`
 * Serves uploaded news images statically while routing all /api/* requests to index.php.
 */
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if (str_starts_with($uriPath, '/api/uploads/news/')) {
    $file = __DIR__ . '/uploads/news/' . basename($uriPath);
    if (is_file($file)) {
        $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
        $mime = match ($ext) {
            'webp' => 'image/webp',
            'jpg', 'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            default => 'application/octet-stream',
        };
        header('Content-Type: ' . $mime);
        readfile($file);
        exit;
    }
}

require __DIR__ . '/index.php';
