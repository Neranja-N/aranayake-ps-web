<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../middleware/authorization.php';

/**
 * OWASP ASVS v5.0 Level 3 News/Blog Controller
 *
 * Enforces:
 *  - Parameterized PDO queries (no SQL injection)
 *  - Strict query-parameter & JSON-key allowlists (no mass assignment / parameter pollution)
 *  - Function-level RBAC + object-level BOLA/IDOR ownership checks
 *  - Global rate limiting on public & admin endpoints
 */
final class NewsController
{
    private const ALLOWED_CATEGORIES = ['news', 'notice', 'tender', 'project'];
    private const ALLOWED_STATUSES   = ['draft', 'published'];
    private const MAX_GALLERY_IMAGES = 10;

    /** @var list<string> */
    private const ALLOWED_PAYLOAD_KEYS = [
        'slug',
        'category',
        'title_si',
        'title_en',
        'title_ta',
        'excerpt_si',
        'excerpt_en',
        'excerpt_ta',
        'content_si',
        'content_en',
        'content_ta',
        'cover_image',
        'gallery_images',
        'youtube_url',
        'is_featured',
        'status',
        'published_at',
    ];

    /**
     * Normalizes a DB row so gallery_images is always a clean string[].
     *
     * @param array<string, mixed> $row
     * @return array<string, mixed>
     */
    private static function formatRow(array $row): array
    {
        $gallery = [];
        if (!empty($row['gallery_images']) && is_string($row['gallery_images'])) {
            $decoded = json_decode($row['gallery_images'], true);
            if (is_array($decoded)) {
                foreach ($decoded as $img) {
                    if (is_string($img) && $img !== '') {
                        $gallery[] = $img;
                    }
                }
            }
        }
        $row['gallery_images'] = $gallery;
        $row['youtube_url'] = isset($row['youtube_url']) && is_string($row['youtube_url']) && $row['youtube_url'] !== ''
            ? $row['youtube_url']
            : null;
        return $row;
    }

    /**
     * Public GET /api/news?category=news&search=...&page=1&limit=12
     */
    public static function publicIndex(): never
    {
        Security::enforceRateLimit('public_news_list', 180, 60);
        Security::assertAllowedQueryKeys(['category', 'search', 'page', 'limit']);

        $page   = max(1, min(1000, (int) ($_GET['page'] ?? 1)));
        $limit  = max(1, min(50, (int) ($_GET['limit'] ?? 12)));
        $offset = ($page - 1) * $limit;

        $category = isset($_GET['category']) ? Security::cleanString((string) $_GET['category'], 20) : '';
        if ($category !== '' && !in_array($category, self::ALLOWED_CATEGORIES, true)) {
            Security::jsonResponse(['error' => 'Invalid news category filter.'], 400);
        }

        $search = isset($_GET['search']) ? Security::cleanString((string) $_GET['search'], 100) : '';

        $where  = ["status = 'published'"];
        $params = [];

        if ($category !== '') {
            $where[]            = 'category = :category';
            $params['category'] = $category;
        }

        if ($search !== '') {
            $escapedSearch = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $search);
            $where[]       = '(title_si LIKE :q1 OR title_en LIKE :q2 OR title_ta LIKE :q3 OR excerpt_si LIKE :q4)';
            $likeVal       = '%' . $escapedSearch . '%';
            $params['q1']  = $likeVal;
            $params['q2']  = $likeVal;
            $params['q3']  = $likeVal;
            $params['q4']  = $likeVal;
        }

        $whereSql = implode(' AND ', $where);

        $countStmt = Database::query("SELECT COUNT(*) AS total FROM news_posts WHERE {$whereSql}", $params);
        $total     = (int) (($countStmt->fetch())['total'] ?? 0);

        $params['limit']  = $limit;
        $params['offset'] = $offset;

        $stmt = Database::query(
            "SELECT id, slug, category, title_si, title_en, title_ta, excerpt_si, excerpt_en, excerpt_ta,
                    cover_image, gallery_images, youtube_url, is_featured, published_at, created_at
             FROM news_posts
             WHERE {$whereSql}
             ORDER BY is_featured DESC, published_at DESC, id DESC
             LIMIT :limit OFFSET :offset",
            $params
        );

        $items = array_map([self::class, 'formatRow'], $stmt->fetchAll());

        header('Cache-Control: public, max-age=30, stale-while-revalidate=120');
        Security::jsonResponse([
            'items'      => $items,
            'pagination' => [
                'page'       => $page,
                'limit'      => $limit,
                'total'      => $total,
                'totalPages' => (int) ceil($total / $limit),
            ],
        ]);
    }

    /**
     * Public GET /api/news/{slug}
     */
    public static function publicShow(string $slug): never
    {
        Security::enforceRateLimit('public_news_show', 240, 60);
        Security::assertAllowedQueryKeys([]);

        $cleanSlug = Security::sanitizeSlug($slug);
        if ($cleanSlug === '' || $cleanSlug !== $slug) {
            Security::jsonResponse(['error' => 'Invalid article slug.'], 400);
        }

        $stmt = Database::query(
            "SELECT id, slug, category, title_si, title_en, title_ta,
                    excerpt_si, excerpt_en, excerpt_ta,
                    content_si, content_en, content_ta,
                    cover_image, gallery_images, youtube_url, is_featured, published_at, created_at, updated_at
             FROM news_posts
             WHERE slug = :slug AND status = 'published'
             LIMIT 1",
            ['slug' => $cleanSlug]
        );
        $post = $stmt->fetch();

        if (!is_array($post)) {
            Security::jsonResponse(['error' => 'Article not found.'], 404);
        }

        header('Cache-Control: public, max-age=60, stale-while-revalidate=300');
        Security::jsonResponse(['item' => self::formatRow($post)]);
    }

    /**
     * Protected GET /api/admin/news
     */
    public static function adminIndex(): never
    {
        $user = AuthMiddleware::requireAuth();
        Authorization::requirePermission($user, 'news:list_admin');
        Security::assertAllowedQueryKeys([]);

        // Editors see only their own posts + published posts (strict object scoping); Admins see all
        if (Authorization::can($user, 'news:update_any')) {
            $stmt = Database::query(
                'SELECT n.id, n.slug, n.category, n.title_si, n.title_en, n.title_ta,
                        n.excerpt_si, n.excerpt_en, n.excerpt_ta,
                        n.content_si, n.content_en, n.content_ta,
                        n.cover_image, n.gallery_images, n.youtube_url, n.is_featured, n.status,
                        n.published_at, n.created_at, n.updated_at, n.author_id,
                        u.full_name AS author_name
                 FROM news_posts n
                 LEFT JOIN admin_users u ON u.id = n.author_id
                 ORDER BY n.created_at DESC
                 LIMIT 200'
            );
        } else {
            $stmt = Database::query(
                "SELECT n.id, n.slug, n.category, n.title_si, n.title_en, n.title_ta,
                        n.excerpt_si, n.excerpt_en, n.excerpt_ta,
                        n.content_si, n.content_en, n.content_ta,
                        n.cover_image, n.gallery_images, n.youtube_url, n.is_featured, n.status,
                        n.published_at, n.created_at, n.updated_at, n.author_id,
                        u.full_name AS author_name
                 FROM news_posts n
                 LEFT JOIN admin_users u ON u.id = n.author_id
                 WHERE n.author_id = :uid OR n.status = 'published'
                 ORDER BY n.created_at DESC
                 LIMIT 200",
                ['uid' => $user['id']]
            );
        }

        $items = array_map([self::class, 'formatRow'], $stmt->fetchAll());
        Security::jsonResponse(['items' => $items]);
    }

    /**
     * Protected POST /api/admin/news
     */
    public static function create(): never
    {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Security::enforceRateLimit('admin_news_write', 60, 900, (string) $user['id']);

        $body = Security::getJsonBody();
        Security::assertAllowedKeys($body, self::ALLOWED_PAYLOAD_KEYS);
        $data = self::validatePayload($body);

        Authorization::requireNewsWritePolicy(
            $user,
            null,
            $data['status'],
            $data['is_featured'],
            false
        );

        $slug = $data['slug'];
        $existing = Database::query('SELECT id FROM news_posts WHERE slug = :slug LIMIT 1', ['slug' => $slug])->fetch();
        if (is_array($existing)) {
            $slug .= '-' . substr(bin2hex(random_bytes(3)), 0, 6);
        }

        $publishedAt = $data['status'] === 'published'
            ? ($data['published_at'] ?: date('Y-m-d H:i:s'))
            : null;

        Database::query(
            'INSERT INTO news_posts
             (slug, category, title_si, title_en, title_ta, excerpt_si, excerpt_en, excerpt_ta,
              content_si, content_en, content_ta, cover_image, gallery_images, youtube_url, is_featured, status, published_at, author_id)
             VALUES
             (:slug, :category, :title_si, :title_en, :title_ta, :excerpt_si, :excerpt_en, :excerpt_ta,
              :content_si, :content_en, :content_ta, :cover_image, :gallery_images, :youtube_url, :is_featured, :status, :published_at, :author_id)',
            [
                'slug'           => $slug,
                'category'       => $data['category'],
                'title_si'       => $data['title_si'],
                'title_en'       => $data['title_en'],
                'title_ta'       => $data['title_ta'],
                'excerpt_si'     => $data['excerpt_si'],
                'excerpt_en'     => $data['excerpt_en'],
                'excerpt_ta'     => $data['excerpt_ta'],
                'content_si'     => $data['content_si'],
                'content_en'     => $data['content_en'],
                'content_ta'     => $data['content_ta'],
                'cover_image'    => $data['cover_image'],
                'gallery_images' => $data['gallery_images_json'],
                'youtube_url'    => $data['youtube_url'],
                'is_featured'    => $data['is_featured'] ? 1 : 0,
                'status'         => $data['status'],
                'published_at'   => $publishedAt,
                'author_id'      => $user['id'],
            ]
        );

        $newId = (int) Database::connection()->lastInsertId();
        Security::jsonResponse(['id' => $newId, 'slug' => $slug, 'message' => 'News post created.'], 201);
    }

    /**
     * Protected PUT /api/admin/news/{id}
     */
    public static function update(int $id): never
    {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Security::enforceRateLimit('admin_news_write', 60, 900, (string) $user['id']);

        if ($id <= 0) {
            Security::jsonResponse(['error' => 'Invalid post ID.'], 400);
        }

        $current = Database::query(
            'SELECT id, author_id, published_at FROM news_posts WHERE id = :id LIMIT 1',
            ['id' => $id]
        )->fetch();
        if (!is_array($current)) {
            Security::jsonResponse(['error' => 'News post not found.'], 404);
        }

        $body = Security::getJsonBody();
        Security::assertAllowedKeys($body, self::ALLOWED_PAYLOAD_KEYS);
        $data = self::validatePayload($body);

        $existingAuthorId = isset($current['author_id']) ? (int) $current['author_id'] : null;
        Authorization::requireNewsWritePolicy(
            $user,
            $existingAuthorId,
            $data['status'],
            $data['is_featured'],
            true
        );

        $publishedAt = $data['status'] === 'published'
            ? ($data['published_at'] ?: ($current['published_at'] ?: date('Y-m-d H:i:s')))
            : null;

        Database::query(
            'UPDATE news_posts
             SET category = :category,
                 title_si = :title_si,
                 title_en = :title_en,
                 title_ta = :title_ta,
                 excerpt_si = :excerpt_si,
                 excerpt_en = :excerpt_en,
                 excerpt_ta = :excerpt_ta,
                 content_si = :content_si,
                 content_en = :content_en,
                 content_ta = :content_ta,
                 cover_image = :cover_image,
                 gallery_images = :gallery_images,
                 youtube_url = :youtube_url,
                 is_featured = :is_featured,
                 status = :status,
                 published_at = :published_at
             WHERE id = :id',
            [
                'id'             => $id,
                'category'       => $data['category'],
                'title_si'       => $data['title_si'],
                'title_en'       => $data['title_en'],
                'title_ta'       => $data['title_ta'],
                'excerpt_si'     => $data['excerpt_si'],
                'excerpt_en'     => $data['excerpt_en'],
                'excerpt_ta'     => $data['excerpt_ta'],
                'content_si'     => $data['content_si'],
                'content_en'     => $data['content_en'],
                'content_ta'     => $data['content_ta'],
                'cover_image'    => $data['cover_image'],
                'gallery_images' => $data['gallery_images_json'],
                'youtube_url'    => $data['youtube_url'],
                'is_featured'    => $data['is_featured'] ? 1 : 0,
                'status'         => $data['status'],
                'published_at'   => $publishedAt,
            ]
        );

        Security::jsonResponse(['id' => $id, 'message' => 'News post updated.']);
    }

    /**
     * Protected DELETE /api/admin/news/{id}
     * Strictly restricted to `admin` role via RBAC policy.
     */
    public static function delete(int $id): never
    {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Authorization::requirePermission($user, 'news:delete');
        Security::enforceRateLimit('admin_news_write', 60, 900, (string) $user['id']);

        if ($id <= 0) {
            Security::jsonResponse(['error' => 'Invalid post ID.'], 400);
        }

        $stmt = Database::query('DELETE FROM news_posts WHERE id = :id', ['id' => $id]);
        if ($stmt->rowCount() === 0) {
            Security::jsonResponse(['error' => 'News post not found.'], 404);
        }

        Security::jsonResponse(['message' => 'News post deleted.']);
    }

    private static function isValidRelativeImagePath(string $path): bool
    {
        if (str_contains($path, '..') || str_contains($path, "\0")) {
            return false;
        }
        return (bool) preg_match('#^/(api/uploads/news|assets/images)/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(jpg|jpeg|png|webp)$#i', $path);
    }

    /**
     * Strictly validates YouTube URLs and normalizes to canonical watch URL.
     * Prevents javascript:, arbitrary iframe embeds, or XSS payloads.
     */
    private static function normalizeYouTubeUrl(string $raw): ?string
    {
        $trimmed = trim($raw);
        if ($trimmed === '') {
            return null;
        }
        if (preg_match('~^(?:https?://)?(?:www\.|m\.)?(?:youtube\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/)|youtu\.be/)([a-zA-Z0-9_-]{11})(?:[?&#].*)?$~', $trimmed, $m)) {
            return 'https://www.youtube.com/watch?v=' . $m[1];
        }
        Security::jsonResponse([
            'error' => 'Invalid YouTube URL. Please enter a valid youtube.com or youtu.be video link.',
        ], 422);
    }

    /**
     * Validates and sanitizes incoming news JSON payload (strict reject-on-invalid ASVS v5.0 V2).
     *
     * @param array<string, mixed> $body
     * @return array<string, mixed>
     */
    private static function validatePayload(array $body): array
    {
        $titleSi   = Security::cleanString($body['title_si'] ?? '', 240);
        $excerptSi = Security::cleanString($body['excerpt_si'] ?? '', 600, true);
        $contentSi = Security::cleanString($body['content_si'] ?? '', 30000, true);

        if ($titleSi === '' || $contentSi === '') {
            Security::jsonResponse(['error' => 'Sinhala title (title_si) and content (content_si) are required.'], 422);
        }

        $category = Security::cleanString($body['category'] ?? 'news', 20);
        if (!in_array($category, self::ALLOWED_CATEGORIES, true)) {
            Security::jsonResponse(['error' => 'Invalid category value.'], 422);
        }

        $status = Security::cleanString($body['status'] ?? 'draft', 20);
        if (!in_array($status, self::ALLOWED_STATUSES, true)) {
            Security::jsonResponse(['error' => 'Invalid publication status value.'], 422);
        }

        if (isset($body['is_featured']) && !is_bool($body['is_featured'])) {
            Security::jsonResponse(['error' => 'Field is_featured must be a boolean.'], 422);
        }

        $rawSlug = Security::cleanString($body['slug'] ?? '', 140);
        $slug    = Security::sanitizeSlug($rawSlug !== '' ? $rawSlug : (string) ($body['title_en'] ?? ''));
        if ($slug === '') {
            $slug = 'news-' . date('Ymd-His') . '-' . substr(bin2hex(random_bytes(2)), 0, 4);
        }

        $coverImage = Security::cleanString($body['cover_image'] ?? '', 255);
        if ($coverImage !== '' && !self::isValidRelativeImagePath($coverImage)) {
            Security::jsonResponse(['error' => 'Invalid cover image path.'], 422);
        }

        // Validate optional multi-image gallery array (up to 10 verified relative paths)
        $cleanGallery = [];
        if (array_key_exists('gallery_images', $body)) {
            if (!is_array($body['gallery_images']) || !array_is_list($body['gallery_images'])) {
                Security::jsonResponse(['error' => 'gallery_images must be an array of image paths.'], 422);
            }
            if (count($body['gallery_images']) > self::MAX_GALLERY_IMAGES) {
                Security::jsonResponse(['error' => 'Maximum 10 gallery images allowed per article.'], 422);
            }
            foreach ($body['gallery_images'] as $item) {
                $imgPath = Security::cleanString($item, 255);
                if ($imgPath !== '') {
                    if (!self::isValidRelativeImagePath($imgPath)) {
                        Security::jsonResponse(['error' => 'Invalid gallery image path.'], 422);
                    }
                    if (!in_array($imgPath, $cleanGallery, true)) {
                        $cleanGallery[] = $imgPath;
                    }
                }
            }
        }
        if ($coverImage === '' && count($cleanGallery) > 0) {
            $coverImage = $cleanGallery[0];
        }

        $youtubeUrl = self::normalizeYouTubeUrl(Security::cleanString($body['youtube_url'] ?? '', 255));

        $publishedAt = null;
        if (isset($body['published_at']) && $body['published_at'] !== '' && $body['published_at'] !== null) {
            if (!is_string($body['published_at']) || !preg_match('/^\d{4}-\d{2}-\d{2}/', $body['published_at'])) {
                Security::jsonResponse(['error' => 'Invalid published_at date format (expected YYYY-MM-DD).'], 422);
            }
            $dateStr = substr($body['published_at'], 0, 10);
            $dt      = DateTimeImmutable::createFromFormat('Y-m-d', $dateStr);
            if ($dt === false || $dt->format('Y-m-d') !== $dateStr) {
                Security::jsonResponse(['error' => 'Invalid published_at calendar date.'], 422);
            }
            $publishedAt = $dateStr . ' 09:00:00';
        }

        return [
            'slug'                => $slug,
            'category'            => $category,
            'title_si'            => $titleSi,
            'title_en'            => Security::cleanString($body['title_en'] ?? '', 240),
            'title_ta'            => Security::cleanString($body['title_ta'] ?? '', 240),
            'excerpt_si'          => $excerptSi !== '' ? $excerptSi : mb_substr($contentSi, 0, 220, 'UTF-8'),
            'excerpt_en'          => Security::cleanString($body['excerpt_en'] ?? '', 600, true),
            'excerpt_ta'          => Security::cleanString($body['excerpt_ta'] ?? '', 600, true),
            'content_si'          => $contentSi,
            'content_en'          => Security::cleanString($body['content_en'] ?? '', 30000, true),
            'content_ta'          => Security::cleanString($body['content_ta'] ?? '', 30000, true),
            'cover_image'         => $coverImage !== '' ? $coverImage : null,
            'gallery_images_json' => count($cleanGallery) > 0 ? json_encode($cleanGallery, JSON_UNESCAPED_SLASHES) : null,
            'youtube_url'         => $youtubeUrl,
            'is_featured'         => (bool) ($body['is_featured'] ?? false),
            'status'              => $status,
            'published_at'        => $publishedAt,
        ];
    }
}
