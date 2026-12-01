<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';

/**
 * Hardened News Image Uploader.
 *
 * Security defenses:
 *  - Verifies real magic bytes via finfo_file() + getimagesize()
 *  - Rejects SVG, PHP, HTML, and oversized files (> 5 MB)
 *  - Re-encodes pixels through PHP GD when available (strips EXIF & polyglot payloads)
 *  - When GD is not enabled locally (e.g. default XAMPP), scans binary payload for
 *    embedded script/PHP tags before writing to a random hex filename in a non-executable directory
 */
final class UploadController
{
    private const MAX_FILE_BYTES = 5242880; // 5 MB
    private const MAX_WIDTH      = 1600;
    private const ALLOWED_MIMES  = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
    ];

    public static function uploadNewsImage(): never
    {
        AuthMiddleware::requireAuth();
        Security::verifyCsrf();

        if (!isset($_FILES['image']) || !is_array($_FILES['image'])) {
            Security::jsonResponse(['error' => 'No image file provided.'], 400);
        }

        $file = $_FILES['image'];
        if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            Security::jsonResponse(['error' => 'Image upload failed (code ' . (int) ($file['error'] ?? -1) . ').'], 400);
        }

        if (($file['size'] ?? 0) <= 0 || $file['size'] > self::MAX_FILE_BYTES) {
            Security::jsonResponse(['error' => 'Image must be smaller than 5 MB.'], 413);
        }

        $tmpPath = (string) $file['tmp_name'];
        if (!is_uploaded_file($tmpPath)) {
            Security::jsonResponse(['error' => 'Invalid upload source.'], 400);
        }

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime  = (string) $finfo->file($tmpPath);
        if (!isset(self::ALLOWED_MIMES[$mime])) {
            Security::jsonResponse(['error' => 'Only JPEG, PNG, and WebP images are permitted.'], 415);
        }

        $imgInfo = @getimagesize($tmpPath);
        if ($imgInfo === false || $imgInfo[0] < 50 || $imgInfo[1] < 50) {
            Security::jsonResponse(['error' => 'File is not a valid image.'], 422);
        }

        // Resolve upload directory cleanly for both local nested (backend/public/uploads/news)
        // and deployed flat Hostinger (public_html/api/uploads/news)
        $baseDir   = dirname(__DIR__);
        $nestedDir = $baseDir . DIRECTORY_SEPARATOR . 'public' . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'news';
        $flatDir   = $baseDir . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'news';
        $uploadDir = is_dir($baseDir . DIRECTORY_SEPARATOR . 'public') ? $nestedDir : $flatDir;

        if (!is_dir($uploadDir) && !@mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
            Security::jsonResponse(['error' => 'Upload directory is not writable.'], 500);
        }

        // Path A: GD available (Production Hostinger / GD-enabled PHP) -> Full pixel re-encode
        if (extension_loaded('gd') && function_exists('imagecreatefromjpeg')) {
            $src = match ($mime) {
                'image/jpeg' => @imagecreatefromjpeg($tmpPath),
                'image/png'  => @imagecreatefrompng($tmpPath),
                'image/webp' => function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($tmpPath) : false,
                default      => false,
            };

            if ($src === false) {
                Security::jsonResponse(['error' => 'Failed to decode image safely.'], 422);
            }

            $width  = imagesx($src);
            $height = imagesy($src);
            if ($width > self::MAX_WIDTH) {
                $newHeight = (int) round(($height / $width) * self::MAX_WIDTH);
                $resized   = imagecreatetruecolor(self::MAX_WIDTH, $newHeight);
                imagecopyresampled($resized, $src, 0, 0, 0, 0, self::MAX_WIDTH, $newHeight, $width, $height);
                imagedestroy($src);
                $src = $resized;
            }

            $supportsWebp = function_exists('imagewebp');
            $ext          = $supportsWebp ? 'webp' : 'jpg';
            $filename     = 'news-' . date('Ymd') . '-' . bin2hex(random_bytes(8)) . '.' . $ext;
            $destPath     = $uploadDir . DIRECTORY_SEPARATOR . $filename;

            $saved = $supportsWebp
                ? imagewebp($src, $destPath, 84)
                : imagejpeg($src, $destPath, 86);
            imagedestroy($src);

            if (!$saved) {
                Security::jsonResponse(['error' => 'Failed to save processed image.'], 500);
            }

            Security::jsonResponse(['url' => '/api/uploads/news/' . $filename], 201);
        }

        // Path B: Fallback when GD extension is disabled locally (e.g. default XAMPP)
        $rawBytes = @file_get_contents($tmpPath);
        if ($rawBytes === false || preg_match('/<\?php|<\?=|<script\b/i', $rawBytes)) {
            Security::jsonResponse(['error' => 'Rejected unsafe image payload.'], 422);
        }

        $ext      = self::ALLOWED_MIMES[$mime];
        $filename = 'news-' . date('Ymd') . '-' . bin2hex(random_bytes(8)) . '.' . $ext;
        $destPath = $uploadDir . DIRECTORY_SEPARATOR . $filename;

        if (!move_uploaded_file($tmpPath, $destPath)) {
            Security::jsonResponse(['error' => 'Failed to store uploaded image.'], 500);
        }

        Security::jsonResponse(['url' => '/api/uploads/news/' . $filename], 201);
    }
}
