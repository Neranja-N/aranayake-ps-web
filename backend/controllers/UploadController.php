<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/env.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../middleware/authorization.php';

/**
 * OWASP ASVS v5.0 Level 3 Hardened News Image Uploader (V5)
 *
 * Security defenses:
 *  - Authenticated session + session-bound HMAC CSRF + RBAC `upload:image` permission
 *  - Per-user upload rate limiting (max 20 images / 15 min)
 *  - Strict multipart/form-data Content-Type & single-file validation
 *  - Original filename sanitization (blocks path traversal, null bytes, dangerous double extensions)
 *  - 3-way MIME & magic-byte consensus (finfo_file + getimagesize + allowed extension match)
 *  - Decompression bomb guard (min 50x50, max 6000x6000, max 25 MP) BEFORE image decode
 *  - Full pixel re-encode via GD (strips EXIF, GPS, IPTC, comments, and polyglot payloads)
 *  - Fail-closed in production if GD is unavailable; strict binary signature check locally
 *  - Stored under CSPRNG 128-bit random filename with 0644 perms in non-executable uploads folder
 */
final class UploadController
{
    private const MAX_FILE_BYTES  = 5242880;  // 5 MB
    private const MIN_DIMENSION   = 50;
    private const MAX_DIMENSION   = 6000;
    private const MAX_TOTAL_PIXEL = 25000000; // 25 megapixels (decompression bomb defense)
    private const TARGET_WIDTH    = 1600;

    /** @var array<string, array{ext: string, imageType: int, allowedExts: list<string>}> */
    private const ALLOWED_TYPES = [
        'image/jpeg' => ['ext' => 'jpg', 'imageType' => IMAGETYPE_JPEG, 'allowedExts' => ['jpg', 'jpeg']],
        'image/png'  => ['ext' => 'png', 'imageType' => IMAGETYPE_PNG, 'allowedExts' => ['png']],
        'image/webp' => ['ext' => 'webp', 'imageType' => IMAGETYPE_WEBP, 'allowedExts' => ['webp']],
    ];

    public static function uploadNewsImage(): never
    {
        self::handleImageUpload('news', 'news', self::TARGET_WIDTH, 'upload:image');
    }

    /**
     * OWASP ASVS v5.0 Level 3 Banner Uploader (auto-resized to max 1200px wide for fast popup loading).
     */
    public static function uploadBannerImage(): never
    {
        self::handleImageUpload('banners', 'banner', 1200, 'banners:manage');
    }

    private static function handleImageUpload(
        string $subFolder,
        string $filePrefix,
        int $targetWidth,
        string $requiredPermission
    ): never {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Authorization::requirePermission($user, $requiredPermission);
        Security::enforceRateLimit('admin_upload', 20, 900, (string) $user['id']);

        $contentType = strtolower(trim((string) ($_SERVER['CONTENT_TYPE'] ?? '')));
        if (!str_starts_with($contentType, 'multipart/form-data')) {
            Security::jsonResponse(['error' => 'Content-Type must be multipart/form-data.'], 415);
        }

        if (!isset($_FILES['image']) || !is_array($_FILES['image']) || is_array($_FILES['image']['error'] ?? null)) {
            Security::jsonResponse(['error' => 'A single image file field ("image") is required.'], 400);
        }

        $file = $_FILES['image'];
        if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            Security::jsonResponse(['error' => 'Image upload failed.'], 400);
        }

        $size = (int) ($file['size'] ?? 0);
        if ($size <= 0 || $size > self::MAX_FILE_BYTES) {
            Security::jsonResponse(['error' => 'Image must be smaller than 5 MB.'], 413);
        }

        // Validate original filename against traversal, null bytes, and double dangerous extensions
        $origName = (string) ($file['name'] ?? '');
        if (
            $origName === '' ||
            strlen($origName) > 200 ||
            str_contains($origName, "\0") ||
            str_contains($origName, '/') ||
            str_contains($origName, '\\') ||
            str_contains($origName, '..') ||
            preg_match('/\.(php\d?|phtml|phar|svg|html?|js|jsp|asp|sh|cgi|exe)\b/i', $origName)
        ) {
            Security::jsonResponse(['error' => 'Rejected unsafe filename.'], 422);
        }
        $origExt = strtolower(pathinfo($origName, PATHINFO_EXTENSION));

        $tmpPath = (string) ($file['tmp_name'] ?? '');
        if ($tmpPath === '' || !is_uploaded_file($tmpPath)) {
            Security::jsonResponse(['error' => 'Invalid upload source.'], 400);
        }

        // 1. Magic-byte MIME verification via finfo
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime  = (string) $finfo->file($tmpPath);
        if (!isset(self::ALLOWED_TYPES[$mime])) {
            Security::jsonResponse(['error' => 'Only JPEG, PNG, and WebP images are permitted.'], 415);
        }
        $spec = self::ALLOWED_TYPES[$mime];

        // Verify declared filename extension matches actual magic-byte MIME
        if (!in_array($origExt, $spec['allowedExts'], true)) {
            Security::jsonResponse(['error' => 'File extension does not match verified image format.'], 422);
        }

        // 2. Image header & decompression-bomb dimension checks BEFORE decoding pixels
        $imgInfo = @getimagesize($tmpPath);
        if ($imgInfo === false) {
            Security::jsonResponse(['error' => 'File is not a valid image.'], 422);
        }
        $imgW    = (int) $imgInfo[0];
        $imgH    = (int) $imgInfo[1];
        $imgType = (int) $imgInfo[2];

        if ($imgType !== $spec['imageType']) {
            Security::jsonResponse(['error' => 'Image header type mismatch.'], 422);
        }
        if (
            $imgW < self::MIN_DIMENSION ||
            $imgH < self::MIN_DIMENSION ||
            $imgW > self::MAX_DIMENSION ||
            $imgH > self::MAX_DIMENSION ||
            ($imgW * $imgH) > self::MAX_TOTAL_PIXEL
        ) {
            Security::jsonResponse([
                'error' => 'Image dimensions out of permitted bounds (50x50 to 6000x6000, max 25 MP).',
            ], 422);
        }

        // Resolve upload directory cleanly for both local nested (backend/public/uploads/{subFolder})
        // and deployed flat Hostinger (public_html/api/uploads/{subFolder})
        $baseDir   = dirname(__DIR__);
        $nestedDir = $baseDir . DIRECTORY_SEPARATOR . 'public' . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . $subFolder;
        $flatDir   = $baseDir . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . $subFolder;
        $uploadDir = is_dir($baseDir . DIRECTORY_SEPARATOR . 'public') ? $nestedDir : $flatDir;

        if (!is_dir($uploadDir) && !@mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
            Security::jsonResponse(['error' => 'Upload directory is not writable.'], 500);
        }

        // Path A: GD available (Hostinger production / GD-enabled PHP) -> Full pixel re-encode (strips EXIF & polyglots)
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

            $width   = imagesx($src);
            $height  = imagesy($src);
            $targetW = $width > $targetWidth ? $targetWidth : $width;
            $targetH = $width > $targetWidth ? (int) round(($height / $width) * $targetWidth) : $height;

            // Always copy into a brand-new truecolor canvas to guarantee clean pixel reconstruction
            $cleanCanvas = imagecreatetruecolor($targetW, $targetH);
            if ($cleanCanvas === false) {
                imagedestroy($src);
                Security::jsonResponse(['error' => 'Failed to process image canvas.'], 500);
            }

            $supportsWebp = function_exists('imagewebp');
            if ($supportsWebp) {
                imagealphablending($cleanCanvas, false);
                imagesavealpha($cleanCanvas, true);
            } else {
                $white = imagecolorallocate($cleanCanvas, 255, 255, 255);
                if ($white !== false) {
                    imagefill($cleanCanvas, 0, 0, $white);
                }
            }

            imagecopyresampled($cleanCanvas, $src, 0, 0, 0, 0, $targetW, $targetH, $width, $height);
            imagedestroy($src);

            $ext      = $supportsWebp ? 'webp' : 'jpg';
            $filename = $filePrefix . '-' . date('Ymd') . '-' . bin2hex(random_bytes(16)) . '.' . $ext;
            $destPath = $uploadDir . DIRECTORY_SEPARATOR . $filename;

            $saved = $supportsWebp
                ? imagewebp($cleanCanvas, $destPath, 82)
                : imagejpeg($cleanCanvas, $destPath, 84);
            imagedestroy($cleanCanvas);

            if (!$saved) {
                Security::jsonResponse(['error' => 'Failed to save processed image.'], 500);
            }
            @chmod($destPath, 0644);

            Security::jsonResponse(['url' => '/api/uploads/' . $subFolder . '/' . $filename], 201);
        }

        // Fail closed in production if GD pixel re-encoding is unavailable (ASVS v5.0 V5 L3)
        if (Env::isProduction()) {
            error_log('[AranayakePS-API] CRITICAL: PHP GD extension is required in production for safe image re-encoding.');
            Security::jsonResponse(['error' => 'Image processing service unavailable.'], 500);
        }

        // Path B: Local dev fallback (e.g. default XAMPP without GD) — strict binary signature + polyglot scan
        $rawBytes = @file_get_contents($tmpPath);
        if ($rawBytes === false || !self::hasStrictBinarySignature($rawBytes, $mime)) {
            Security::jsonResponse(['error' => 'Invalid binary image signature.'], 422);
        }
        if (preg_match('/<\?php|<\?=|<script\b|<svg\b|<!doctype\s+html/i', $rawBytes)) {
            Security::jsonResponse(['error' => 'Rejected unsafe image payload.'], 422);
        }

        $filename = $filePrefix . '-' . date('Ymd') . '-' . bin2hex(random_bytes(16)) . '.' . $spec['ext'];
        $destPath = $uploadDir . DIRECTORY_SEPARATOR . $filename;

        if (!move_uploaded_file($tmpPath, $destPath)) {
            Security::jsonResponse(['error' => 'Failed to store uploaded image.'], 500);
        }
        @chmod($destPath, 0644);

        Security::jsonResponse(['url' => '/api/uploads/' . $subFolder . '/' . $filename], 201);
    }

    private static function hasStrictBinarySignature(string $bytes, string $mime): bool
    {
        return match ($mime) {
            'image/jpeg' => str_starts_with($bytes, "\xFF\xD8\xFF"),
            'image/png'  => str_starts_with($bytes, "\x89PNG\r\n\x1A\n"),
            'image/webp' => strlen($bytes) >= 12
                && substr($bytes, 0, 4) === 'RIFF'
                && substr($bytes, 8, 4) === 'WEBP',
            default => false,
        };
    }
}
