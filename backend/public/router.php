<?php
declare(strict_types=1);

/**
 * Local development router for `php -S 127.0.0.1:8000 -t backend/public backend/public/router.php`
 * Serves strictly allowlisted uploaded news & banner images statically while routing all /api/* requests to index.php.
 */
$uriPath = parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH) ?: '/';

if (preg_match('#^/api/uploads/(news|banners)/((?:news|banner)-[0-9]{8}-[a-f0-9]{16,32}\.(?:jpe?g|png|webp))$#i', $uriPath, $m)) {
    $subDir = $m[1];
    $fname  = basename($m[2]);
    $file   = __DIR__ . '/uploads/' . $subDir . '/' . $fname;
    if (is_file($file)) {
        $ext  = strtolower(pathinfo($file, PATHINFO_EXTENSION));
        $mime = match ($ext) {
            'webp' => 'image/webp',
            'jpg', 'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            default => 'application/octet-stream',
        };
        header('Content-Type: ' . $mime);
        header('X-Content-Type-Options: nosniff');
        header("Content-Security-Policy: default-src 'none'; sandbox");
        header('Cross-Origin-Resource-Policy: same-origin');
        header('Cache-Control: public, max-age=31536000, immutable');
        readfile($file);
        exit;
    }
}

require __DIR__ . '/index.php';
