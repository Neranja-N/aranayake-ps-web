<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';

/**
 * Hardened News Cover Image Uploader.
 *
 * Security defenses:
 *  - Verifies real magic bytes via finfo_file() + getimagesize()
 *  - Rejects SVG, PHP, HTML, and oversized files (> 5 MB)
 *  - Re-encodes pixels through PHP GD into a brand-new WebP/JPEG file
 *    (strips EXIF metadata and destroys embedded PHP polyglot payloads)
 *  - Writes to a random hex filename inside a non-executable directory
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
            Security::jsonResponse(['error' => 'Image upload failed.'], 400);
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

        $src = match ($mime) {
            'image/jpeg' => @imagecreatefromjpeg($tmpPath),
            'image/png'  => @imagecreatefrompng($tmpPath),
            'image/webp' => @imagecreatefromwebp($tmpPath),
            default      => false,
        };

        if ($src === false) {
            Security::jsonResponse(['error' => 'Failed to decode image safely.'], 422);
        }

        // Resize if wider than MAX_WIDTH
        $width  = imagesx($src);
        $height = imagesy($src);
        if ($width > self::MAX_WIDTH) {
            $newHeight = (int) round(($height / $width) * self::MAX_WIDTH);
            $resized   = imagecreatetruecolor(self::MAX_WIDTH, $newHeight);
            imagecopyresampled($resized, $src, 0, 0, 0, 0, self::MAX_WIDTH, $newHeight, $width, $height);
            imagedestroy($src);
            $src = $resized;
        }

        $uploadDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'public' . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'news';
        if (!is_dir($uploadDir)) {
            // Also support flat deployed structure (api/uploads/news)
            $altDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'news';
            $uploadDir = is_dir(dirname($altDir)) ? $altDir : $uploadDir;
            @mkdir($uploadDir, 0755, true);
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

        Security::jsonResponse([
            'url' => '/api/uploads/news/' . $filename,
        ], 201);
    }
}
