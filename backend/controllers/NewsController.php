<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';

/**
 * Strictly parameterized News/Blog CRUD controller.
 * All dynamic filters are validated against hardcoded allowlists.
 */
final class NewsController
{
    private const ALLOWED_CATEGORIES = ['news', 'notice', 'tender', 'project'];
    private const ALLOWED_STATUSES   = ['draft', 'published'];

    /**
     * Public GET /api/news?category=news&search=...&page=1&limit=12
     */
    public static function publicIndex(): never
    {
        $page     = max(1, (int) ($_GET['page'] ?? 1));
        $limit    = max(1, min(50, (int) ($_GET['limit'] ?? 12)));
        $offset   = ($page - 1) * $limit;
        $category = isset($_GET['category']) ? Security::cleanString((string) $_GET['category'], 20) : '';
        $search   = isset($_GET['search']) ? Security::cleanString((string) $_GET['search'], 100) : '';

        $where  = ["status = 'published'"];
        $params = [];

        if ($category !== '' && in_array($category, self::ALLOWED_CATEGORIES, true)) {
            $where[]            = 'category = :category';
            $params['category'] = $category;
        }

        if ($search !== '') {
            // Escape LIKE wildcards so user input cannot abuse LIKE patterns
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
                    cover_image, is_featured, published_at, created_at
             FROM news_posts
             WHERE {$whereSql}
             ORDER BY is_featured DESC, published_at DESC, id DESC
             LIMIT :limit OFFSET :offset",
            $params
        );

        Security::jsonResponse([
            'items'      => $stmt->fetchAll(),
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
        $cleanSlug = Security::sanitizeSlug($slug);
        if ($cleanSlug === '') {
            Security::jsonResponse(['error' => 'Invalid article slug.'], 400);
        }

        $stmt = Database::query(
            "SELECT id, slug, category, title_si, title_en, title_ta,
                    excerpt_si, excerpt_en, excerpt_ta,
                    content_si, content_en, content_ta,
                    cover_image, is_featured, published_at, created_at, updated_at
             FROM news_posts
             WHERE slug = :slug AND status = 'published'
             LIMIT 1",
            ['slug' => $cleanSlug]
        );
        $post = $stmt->fetch();

        if (!is_array($post)) {
            Security::jsonResponse(['error' => 'Article not found.'], 404);
        }

        Security::jsonResponse(['item' => $post]);
    }

    /**
     * Protected GET /api/admin/news
     */
    public static function adminIndex(): never
    {
        AuthMiddleware::requireAuth();

        $stmt = Database::query(
            'SELECT n.id, n.slug, n.category, n.title_si, n.title_en, n.title_ta,
                    n.excerpt_si, n.excerpt_en, n.excerpt_ta,
                    n.content_si, n.content_en, n.content_ta,
                    n.cover_image, n.is_featured, n.status, n.published_at, n.created_at, n.updated_at,
                    u.full_name AS author_name
             FROM news_posts n
             LEFT JOIN admin_users u ON u.id = n.author_id
             ORDER BY n.created_at DESC
             LIMIT 200'
        );

        Security::jsonResponse(['items' => $stmt->fetchAll()]);
    }

    /**
     * Protected POST /api/admin/news
     */
    public static function create(): never
    {
        $user = AuthMiddleware::requireAuth();
        Security::verifyCsrf();
        $data = self::validatePayload(Security::getJsonBody());

        // Ensure unique slug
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
              content_si, content_en, content_ta, cover_image, is_featured, status, published_at, author_id)
             VALUES
             (:slug, :category, :title_si, :title_en, :title_ta, :excerpt_si, :excerpt_en, :excerpt_ta,
              :content_si, :content_en, :content_ta, :cover_image, :is_featured, :status, :published_at, :author_id)',
            [
                'slug'         => $slug,
                'category'     => $data['category'],
                'title_si'     => $data['title_si'],
                'title_en'     => $data['title_en'],
                'title_ta'     => $data['title_ta'],
                'excerpt_si'   => $data['excerpt_si'],
                'excerpt_en'   => $data['excerpt_en'],
                'excerpt_ta'   => $data['excerpt_ta'],
                'content_si'   => $data['content_si'],
                'content_en'   => $data['content_en'],
                'content_ta'   => $data['content_ta'],
                'cover_image'  => $data['cover_image'],
                'is_featured'  => $data['is_featured'] ? 1 : 0,
                'status'       => $data['status'],
                'published_at' => $publishedAt,
                'author_id'    => $user['id'],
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
        AuthMiddleware::requireAuth();
        Security::verifyCsrf();

        if ($id <= 0) {
            Security::jsonResponse(['error' => 'Invalid post ID.'], 400);
        }

        $current = Database::query('SELECT id, published_at FROM news_posts WHERE id = :id LIMIT 1', ['id' => $id])->fetch();
        if (!is_array($current)) {
            Security::jsonResponse(['error' => 'News post not found.'], 404);
        }

        $data = self::validatePayload(Security::getJsonBody());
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
                 is_featured = :is_featured,
                 status = :status,
                 published_at = :published_at
             WHERE id = :id',
            [
                'id'           => $id,
                'category'     => $data['category'],
                'title_si'     => $data['title_si'],
                'title_en'     => $data['title_en'],
                'title_ta'     => $data['title_ta'],
                'excerpt_si'   => $data['excerpt_si'],
                'excerpt_en'   => $data['excerpt_en'],
                'excerpt_ta'   => $data['excerpt_ta'],
                'content_si'   => $data['content_si'],
                'content_en'   => $data['content_en'],
                'content_ta'   => $data['content_ta'],
                'cover_image'  => $data['cover_image'],
                'is_featured'  => $data['is_featured'] ? 1 : 0,
                'status'       => $data['status'],
                'published_at' => $publishedAt,
            ]
        );

        Security::jsonResponse(['id' => $id, 'message' => 'News post updated.']);
    }

    /**
     * Protected DELETE /api/admin/news/{id}
     */
    public static function delete(int $id): never
    {
        AuthMiddleware::requireAuth();
        Security::verifyCsrf();

        if ($id <= 0) {
            Security::jsonResponse(['error' => 'Invalid post ID.'], 400);
        }

        $stmt = Database::query('DELETE FROM news_posts WHERE id = :id', ['id' => $id]);
        if ($stmt->rowCount() === 0) {
            Security::jsonResponse(['error' => 'News post not found.'], 404);
        }

        Security::jsonResponse(['message' => 'News post deleted.']);
    }

    /**
     * Validates and sanitizes incoming news JSON payload.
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
            $category = 'news';
        }

        $status = Security::cleanString($body['status'] ?? 'draft', 20);
        if (!in_array($status, self::ALLOWED_STATUSES, true)) {
            $status = 'draft';
        }

        $rawSlug = Security::cleanString($body['slug'] ?? '', 140);
        $slug    = Security::sanitizeSlug($rawSlug !== '' ? $rawSlug : (string) ($body['title_en'] ?? ''));
        if ($slug === '') {
            $slug = 'news-' . date('Ymd-His') . '-' . substr(bin2hex(random_bytes(2)), 0, 4);
        }

        $coverImage = Security::cleanString($body['cover_image'] ?? '', 255);
        // Only allow safe relative upload/asset paths (blocks javascript:, data:, SSRF URLs)
        if ($coverImage !== '' && !preg_match('#^/(api/uploads/news|assets/images)/[a-zA-Z0-9._-]+$#', $coverImage)) {
            Security::jsonResponse(['error' => 'Invalid cover image path.'], 422);
        }

        $publishedAt = null;
        if (!empty($body['published_at']) && is_string($body['published_at'])) {
            $dt = DateTimeImmutable::createFromFormat('Y-m-d', substr($body['published_at'], 0, 10));
            if ($dt !== false) {
                $publishedAt = $dt->format('Y-m-d') . ' 09:00:00';
            }
        }

        return [
            'slug'         => $slug,
            'category'     => $category,
            'title_si'     => $titleSi,
            'title_en'     => Security::cleanString($body['title_en'] ?? '', 240),
            'title_ta'     => Security::cleanString($body['title_ta'] ?? '', 240),
            'excerpt_si'   => $excerptSi !== '' ? $excerptSi : mb_substr($contentSi, 0, 220, 'UTF-8'),
            'excerpt_en'   => Security::cleanString($body['excerpt_en'] ?? '', 600, true),
            'excerpt_ta'   => Security::cleanString($body['excerpt_ta'] ?? '', 600, true),
            'content_si'   => $contentSi,
            'content_en'   => Security::cleanString($body['content_en'] ?? '', 30000, true),
            'content_ta'   => Security::cleanString($body['content_ta'] ?? '', 30000, true),
            'cover_image'  => $coverImage !== '' ? $coverImage : null,
            'is_featured'  => !empty($body['is_featured']),
            'status'       => $status,
            'published_at' => $publishedAt,
        ];
    }
}
