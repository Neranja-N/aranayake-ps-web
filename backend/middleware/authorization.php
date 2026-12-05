<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/security.php';

/**
 * OWASP ASVS v5.0 Level 3 Centralized Authorization Engine (V8)
 *
 * Principles enforced:
 *  - Deny-by-default RBAC capability matrix
 *  - Function-level AND object-level (BOLA / IDOR) ownership checks
 *  - Zero reliance on client-side role enforcement
 */
final class Authorization
{
    /**
     * Explicit Role -> Permission capability matrix.
     * Any unlisted permission is denied by default.
     *
     * @var array<string, list<string>>
     */
    private const ROLE_PERMISSIONS = [
        'admin' => [
            'news:list_admin',
            'news:create',
            'news:publish',
            'news:feature',
            'news:update_any',
            'news:update_own',
            'news:delete',
            'upload:image',
            'banners:manage',
            'sessions:manage_own',
        ],
        'editor' => [
            'news:list_admin',
            'news:create',
            'news:update_own',
            'upload:image',
            'sessions:manage_own',
        ],
    ];

    /**
     * @param array{role: string} $user
     */
    public static function can(array $user, string $permission): bool
    {
        $role = (string) ($user['role'] ?? '');
        if (!isset(self::ROLE_PERMISSIONS[$role])) {
            return false;
        }
        return in_array($permission, self::ROLE_PERMISSIONS[$role], true);
    }

    /**
     * Enforces function-level permission; fails closed with HTTP 403.
     *
     * @param array{role: string} $user
     */
    public static function requirePermission(array $user, string $permission): void
    {
        if (!self::can($user, $permission)) {
            Security::jsonResponse([
                'error' => 'You do not have permission to perform this action.',
            ], 403);
        }
    }

    /**
     * Enforces both function-level & object-level (BOLA/IDOR) access rules for News create/update:
     *  - Editors can create drafts & update ONLY their own posts (cannot publish, feature, or edit others' posts).
     *  - Admins can create, publish, feature, update any post, and delete posts.
     *
     * @param array{id: int, role: string} $user
     */
    public static function requireNewsWritePolicy(
        array $user,
        ?int $existingAuthorId,
        string $requestedStatus,
        bool $requestedFeatured,
        bool $isUpdate
    ): void {
        if ($isUpdate) {
            $canAny = self::can($user, 'news:update_any');
            $canOwn = self::can($user, 'news:update_own')
                && $existingAuthorId !== null
                && $existingAuthorId === (int) $user['id'];

            if (!$canAny && !$canOwn) {
                Security::jsonResponse([
                    'error' => 'You are only permitted to modify articles you authored.',
                ], 403);
            }
        } else {
            self::requirePermission($user, 'news:create');
        }

        if ($requestedStatus === 'published' && !self::can($user, 'news:publish')) {
            Security::jsonResponse([
                'error' => 'Only administrators may publish articles directly. Please save as draft.',
            ], 403);
        }

        if ($requestedFeatured && !self::can($user, 'news:feature')) {
            Security::jsonResponse([
                'error' => 'Only administrators may mark articles as featured.',
            ], 403);
        }
    }

    /**
     * Returns the explicit permission list for the frontend UI (for UX hints only — backend always enforces).
     *
     * @return list<string>
     */
    public static function permissionsForRole(string $role): array
    {
        return self::ROLE_PERMISSIONS[$role] ?? [];
    }
}
