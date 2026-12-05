<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/security.php';
require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../middleware/authorization.php';

/**
 * OWASP ASVS v5.0 Level 3 Popup & Announcement Banner Controller
 *
 * Enforces:
 *  - Parameterized PDO queries (zero SQL injection)
 *  - Strict RBAC (`banners:manage` — admin role only) + session-bound HMAC CSRF
 *  - Strict JSON key allowlisting (blocks mass-assignment)
 *  - Strict URL validation (blocks javascript:/data:/vbscript: XSS vectors)
 *  - Verified relative image path allowlist (`/api/uploads/banners/` or `/assets/images/`)
 *  - Global rate limiting on public & admin endpoints
 */
final class BannerController
{
    private const ALLOWED_MODES       = ['popup', 'ribbon'];
    private const ALLOWED_FREQUENCIES = ['session', 'daily', 'always'];

    /** @var list<string> */
    private const ALLOWED_PAYLOAD_KEYS = [
        'display_mode',
        'badge_si',
        'badge_en',
        'badge_ta',
        'title_si',
        'title_en',
        'title_ta',
        'subtitle_si',
        'subtitle_en',
        'subtitle_ta',
        'image_url',
        'cta_label_si',
        'cta_label_en',
        'cta_label_ta',
        'cta_url',
        'frequency',
        'priority',
        'starts_at',
        'ends_at',
        'is_active',
    ];

    /**
     * @param array<string, mixed> $row
     * @return array<string, mixed>
     */
    private static function formatRow(array $row): array
    {
        return [
            'id'           => (int) $row['id'],
            'display_mode' => (string) $row['display_mode'],
            'badge_si'     => (string) ($row['badge_si'] ?? ''),
            'badge_en'     => (string) ($row['badge_en'] ?? ''),
            'badge_ta'     => (string) ($row['badge_ta'] ?? ''),
            'title_si'     => (string) ($row['title_si'] ?? ''),
            'title_en'     => (string) ($row['title_en'] ?? ''),
            'title_ta'     => (string) ($row['title_ta'] ?? ''),
            'subtitle_si'  => (string) ($row['subtitle_si'] ?? ''),
            'subtitle_en'  => (string) ($row['subtitle_en'] ?? ''),
            'subtitle_ta'  => (string) ($row['subtitle_ta'] ?? ''),
            'image_url'    => !empty($row['image_url']) ? (string) $row['image_url'] : null,
            'cta_label_si' => (string) ($row['cta_label_si'] ?? ''),
            'cta_label_en' => (string) ($row['cta_label_en'] ?? ''),
            'cta_label_ta' => (string) ($row['cta_label_ta'] ?? ''),
            'cta_url'      => !empty($row['cta_url']) ? (string) $row['cta_url'] : null,
            'frequency'    => (string) ($row['frequency'] ?? 'session'),
            'priority'     => (int) ($row['priority'] ?? 10),
            'starts_at'    => !empty($row['starts_at']) ? (string) $row['starts_at'] : null,
            'ends_at'      => !empty($row['ends_at']) ? (string) $row['ends_at'] : null,
            'is_active'    => ((int) ($row['is_active'] ?? 0)) === 1,
            'created_at'   => (string) ($row['created_at'] ?? ''),
            'updated_at'   => (string) ($row['updated_at'] ?? ''),
        ];
    }

    /**
     * Public GET /api/banners
     * Returns only active, schedule-eligible banners ordered by priority ASC, id DESC.
     */
    public static function publicIndex(): never
    {
        Security::enforceRateLimit('public_banners', 180, 60);
        Security::assertAllowedQueryKeys([]);

        $stmt = Database::query(
            'SELECT id, display_mode, badge_si, badge_en, badge_ta,
                    title_si, title_en, title_ta,
                    subtitle_si, subtitle_en, subtitle_ta,
                    image_url, cta_label_si, cta_label_en, cta_label_ta, cta_url,
                    frequency, priority, starts_at, ends_at, is_active, created_at, updated_at
             FROM popup_banners
             WHERE is_active = 1
               AND (starts_at IS NULL OR starts_at <= NOW())
               AND (ends_at IS NULL OR ends_at >= NOW())
             ORDER BY priority ASC, id DESC
             LIMIT 12'
        );

        $items = array_map([self::class, 'formatRow'], $stmt->fetchAll());
        header('Cache-Control: public, max-age=30, stale-while-revalidate=120');
        Security::jsonResponse(['items' => $items]);
    }

    /**
     * Protected GET /api/admin/banners
     */
    public static function adminIndex(): never
    {
        $user = AuthMiddleware::requireAuth();
        Authorization::requirePermission($user, 'banners:manage');
        Security::assertAllowedQueryKeys([]);

        $stmt = Database::query(
            'SELECT id, display_mode, badge_si, badge_en, badge_ta,
                    title_si, title_en, title_ta,
                    subtitle_si, subtitle_en, subtitle_ta,
                    image_url, cta_label_si, cta_label_en, cta_label_ta, cta_url,
                    frequency, priority, starts_at, ends_at, is_active, created_at, updated_at
             FROM popup_banners
             ORDER BY is_active DESC, priority ASC, id DESC
             LIMIT 50'
        );

        $items = array_map([self::class, 'formatRow'], $stmt->fetchAll());
        Security::jsonResponse(['items' => $items]);
    }

    /**
     * Protected POST /api/admin/banners
     */
    public static function create(): never
    {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Authorization::requirePermission($user, 'banners:manage');
        Security::enforceRateLimit('admin_banner_write', 40, 900, (string) $user['id']);

        $body = Security::getJsonBody();
        Security::assertAllowedKeys($body, self::ALLOWED_PAYLOAD_KEYS);
        $data = self::validatePayload($body);

        Database::query(
            'INSERT INTO popup_banners
             (display_mode, badge_si, badge_en, badge_ta, title_si, title_en, title_ta,
              subtitle_si, subtitle_en, subtitle_ta, image_url,
              cta_label_si, cta_label_en, cta_label_ta, cta_url,
              frequency, priority, starts_at, ends_at, is_active, author_id)
             VALUES
             (:display_mode, :badge_si, :badge_en, :badge_ta, :title_si, :title_en, :title_ta,
              :subtitle_si, :subtitle_en, :subtitle_ta, :image_url,
              :cta_label_si, :cta_label_en, :cta_label_ta, :cta_url,
              :frequency, :priority, :starts_at, :ends_at, :is_active, :author_id)',
            [
                'display_mode' => $data['display_mode'],
                'badge_si'     => $data['badge_si'],
                'badge_en'     => $data['badge_en'],
                'badge_ta'     => $data['badge_ta'],
                'title_si'     => $data['title_si'],
                'title_en'     => $data['title_en'],
                'title_ta'     => $data['title_ta'],
                'subtitle_si'  => $data['subtitle_si'],
                'subtitle_en'  => $data['subtitle_en'],
                'subtitle_ta'  => $data['subtitle_ta'],
                'image_url'    => $data['image_url'],
                'cta_label_si' => $data['cta_label_si'],
                'cta_label_en' => $data['cta_label_en'],
                'cta_label_ta' => $data['cta_label_ta'],
                'cta_url'      => $data['cta_url'],
                'frequency'    => $data['frequency'],
                'priority'     => $data['priority'],
                'starts_at'    => $data['starts_at'],
                'ends_at'      => $data['ends_at'],
                'is_active'    => $data['is_active'] ? 1 : 0,
                'author_id'    => $user['id'],
            ]
        );

        $newId = (int) Database::connection()->lastInsertId();
        Security::jsonResponse(['id' => $newId, 'message' => 'Popup banner created.'], 201);
    }

    /**
     * Protected PUT /api/admin/banners/{id}
     */
    public static function update(int $id): never
    {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Authorization::requirePermission($user, 'banners:manage');
        Security::enforceRateLimit('admin_banner_write', 40, 900, (string) $user['id']);

        if ($id <= 0) {
            Security::jsonResponse(['error' => 'Invalid banner ID.'], 400);
        }

        $exists = Database::query('SELECT id FROM popup_banners WHERE id = :id LIMIT 1', ['id' => $id])->fetch();
        if (!is_array($exists)) {
            Security::jsonResponse(['error' => 'Banner not found.'], 404);
        }

        $body = Security::getJsonBody();
        Security::assertAllowedKeys($body, self::ALLOWED_PAYLOAD_KEYS);
        $data = self::validatePayload($body);

        Database::query(
            'UPDATE popup_banners
             SET display_mode = :display_mode,
                 badge_si = :badge_si,
                 badge_en = :badge_en,
                 badge_ta = :badge_ta,
                 title_si = :title_si,
                 title_en = :title_en,
                 title_ta = :title_ta,
                 subtitle_si = :subtitle_si,
                 subtitle_en = :subtitle_en,
                 subtitle_ta = :subtitle_ta,
                 image_url = :image_url,
                 cta_label_si = :cta_label_si,
                 cta_label_en = :cta_label_en,
                 cta_label_ta = :cta_label_ta,
                 cta_url = :cta_url,
                 frequency = :frequency,
                 priority = :priority,
                 starts_at = :starts_at,
                 ends_at = :ends_at,
                 is_active = :is_active
             WHERE id = :id',
            [
                'id'           => $id,
                'display_mode' => $data['display_mode'],
                'badge_si'     => $data['badge_si'],
                'badge_en'     => $data['badge_en'],
                'badge_ta'     => $data['badge_ta'],
                'title_si'     => $data['title_si'],
                'title_en'     => $data['title_en'],
                'title_ta'     => $data['title_ta'],
                'subtitle_si'  => $data['subtitle_si'],
                'subtitle_en'  => $data['subtitle_en'],
                'subtitle_ta'  => $data['subtitle_ta'],
                'image_url'    => $data['image_url'],
                'cta_label_si' => $data['cta_label_si'],
                'cta_label_en' => $data['cta_label_en'],
                'cta_label_ta' => $data['cta_label_ta'],
                'cta_url'      => $data['cta_url'],
                'frequency'    => $data['frequency'],
                'priority'     => $data['priority'],
                'starts_at'    => $data['starts_at'],
                'ends_at'      => $data['ends_at'],
                'is_active'    => $data['is_active'] ? 1 : 0,
            ]
        );

        Security::jsonResponse(['id' => $id, 'message' => 'Popup banner updated.']);
    }

    /**
     * Protected DELETE /api/admin/banners/{id}
     */
    public static function delete(int $id): never
    {
        $user = AuthMiddleware::requireAuthAndCsrf();
        Authorization::requirePermission($user, 'banners:manage');
        Security::enforceRateLimit('admin_banner_write', 40, 900, (string) $user['id']);

        if ($id <= 0) {
            Security::jsonResponse(['error' => 'Invalid banner ID.'], 400);
        }

        $stmt = Database::query('DELETE FROM popup_banners WHERE id = :id', ['id' => $id]);
        if ($stmt->rowCount() === 0) {
            Security::jsonResponse(['error' => 'Banner not found.'], 404);
        }

        Security::jsonResponse(['message' => 'Popup banner deleted.']);
    }

    private static function isValidBannerImagePath(string $path): bool
    {
        if (str_contains($path, '..') || str_contains($path, "\0")) {
            return false;
        }
        return (bool) preg_match('#^/(api/uploads/banners|api/uploads/news|assets/images)/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(jpg|jpeg|png|webp)$#i', $path);
    }

    /**
     * Strictly validates target CTA URL: allows ONLY internal SPA paths (`/path`) or clean `https://` URLs.
     * Rejects `javascript:`, `data:`, `http:`, protocol-relative `//`, and control characters.
     */
    private static function validateCtaUrl(string $raw): ?string
    {
        $trimmed = trim($raw);
        if ($trimmed === '') {
            return null;
        }
        // Internal SPA route (single leading slash, no protocol-relative //)
        if (preg_match('#^/[a-zA-Z0-9/_\-?=&%]+$#', $trimmed) && !str_starts_with($trimmed, '//')) {
            return $trimmed;
        }
        // External HTTPS link only
        if (str_starts_with($trimmed, 'https://') && filter_var($trimmed, FILTER_VALIDATE_URL) !== false) {
            return $trimmed;
        }
        Security::jsonResponse([
            'error' => 'Invalid target link. Use an internal path (e.g. /pay-online) or an https:// URL.',
        ], 422);
    }

    private static function parseOptionalDate(mixed $raw, string $fieldName, bool $endOfDay): ?string
    {
        if ($raw === null || $raw === '') {
            return null;
        }
        if (!is_string($raw) || !preg_match('/^\d{4}-\d{2}-\d{2}/', $raw)) {
            Security::jsonResponse(['error' => "Invalid {$fieldName} date format (expected YYYY-MM-DD)."], 422);
        }
        $dateStr = substr($raw, 0, 10);
        $dt = DateTimeImmutable::createFromFormat('Y-m-d', $dateStr);
        if ($dt === false || $dt->format('Y-m-d') !== $dateStr) {
            Security::jsonResponse(['error' => "Invalid {$fieldName} calendar date."], 422);
        }
        return $dateStr . ($endOfDay ? ' 23:59:59' : ' 00:00:00');
    }

    /**
     * @param array<string, mixed> $body
     * @return array<string, mixed>
     */
    private static function validatePayload(array $body): array
    {
        $mode = Security::cleanString($body['display_mode'] ?? 'popup', 20);
        if (!in_array($mode, self::ALLOWED_MODES, true)) {
            Security::jsonResponse(['error' => 'Invalid display_mode (expected popup or ribbon).'], 422);
        }

        $frequency = Security::cleanString($body['frequency'] ?? 'session', 20);
        if (!in_array($frequency, self::ALLOWED_FREQUENCIES, true)) {
            Security::jsonResponse(['error' => 'Invalid frequency (expected session, daily, or always).'], 422);
        }

        $titleSi = Security::cleanString($body['title_si'] ?? '', 200);
        if ($titleSi === '') {
            Security::jsonResponse(['error' => 'Sinhala title (title_si) is required.'], 422);
        }

        if (isset($body['is_active']) && !is_bool($body['is_active'])) {
            Security::jsonResponse(['error' => 'Field is_active must be a boolean.'], 422);
        }

        $priority = 10;
        if (isset($body['priority'])) {
            if (!is_int($body['priority']) || $body['priority'] < 1 || $body['priority'] > 99) {
                Security::jsonResponse(['error' => 'Priority must be an integer between 1 and 99.'], 422);
            }
            $priority = $body['priority'];
        }

        $imageUrl = Security::cleanString($body['image_url'] ?? '', 255);
        if ($imageUrl !== '' && !self::isValidBannerImagePath($imageUrl)) {
            Security::jsonResponse(['error' => 'Invalid banner image path.'], 422);
        }

        $ctaUrl   = self::validateCtaUrl(Security::cleanString($body['cta_url'] ?? '', 255));
        $startsAt = self::parseOptionalDate($body['starts_at'] ?? null, 'starts_at', false);
        $endsAt   = self::parseOptionalDate($body['ends_at'] ?? null, 'ends_at', true);

        if ($startsAt !== null && $endsAt !== null && $endsAt < $startsAt) {
            Security::jsonResponse(['error' => 'End date must be on or after start date.'], 422);
        }

        return [
            'display_mode' => $mode,
            'badge_si'     => Security::cleanString($body['badge_si'] ?? '', 80),
            'badge_en'     => Security::cleanString($body['badge_en'] ?? '', 80),
            'badge_ta'     => Security::cleanString($body['badge_ta'] ?? '', 80),
            'title_si'     => $titleSi,
            'title_en'     => Security::cleanString($body['title_en'] ?? '', 200),
            'title_ta'     => Security::cleanString($body['title_ta'] ?? '', 200),
            'subtitle_si'  => Security::cleanString($body['subtitle_si'] ?? '', 400, true),
            'subtitle_en'  => Security::cleanString($body['subtitle_en'] ?? '', 400, true),
            'subtitle_ta'  => Security::cleanString($body['subtitle_ta'] ?? '', 400, true),
            'image_url'    => $imageUrl !== '' ? $imageUrl : null,
            'cta_label_si' => Security::cleanString($body['cta_label_si'] ?? '', 80),
            'cta_label_en' => Security::cleanString($body['cta_label_en'] ?? '', 80),
            'cta_label_ta' => Security::cleanString($body['cta_label_ta'] ?? '', 80),
            'cta_url'      => $ctaUrl,
            'frequency'    => $frequency,
            'priority'     => $priority,
            'starts_at'    => $startsAt,
            'ends_at'      => $endsAt,
            'is_active'    => (bool) ($body['is_active'] ?? true),
        ];
    }
}
