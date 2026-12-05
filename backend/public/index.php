<?php
declare(strict_types=1);

/**
 * Aranayake Pradeshiya Sabha — Hardened News API Front Controller (OWASP ASVS v5.0 Level 3)
 * Works identically in local dev (backend/public/) and deployed flat Hostinger (public_html/api/).
 */

// Resolve base directory cleanly whether deployed flat or nested in backend/public
$baseDir = is_dir(__DIR__ . '/config') ? __DIR__ : dirname(__DIR__);

require_once $baseDir . '/config/env.php';
require_once $baseDir . '/config/security.php';
require_once $baseDir . '/controllers/AuthController.php';
require_once $baseDir . '/controllers/NewsController.php';
require_once $baseDir . '/controllers/BannerController.php';
require_once $baseDir . '/controllers/UploadController.php';

date_default_timezone_set('Asia/Colombo');
Env::load();
Security::sendHeaders();

// Never leak PHP stack traces or SQL internals in production
ini_set('display_errors', '0');
error_reporting(E_ALL);

set_exception_handler(static function (Throwable $e): void {
    error_log('[AranayakePS-API][' . Security::requestId() . '] ' . $e->getMessage());
    Security::jsonResponse([
        'error'     => Env::isProduction()
            ? 'An unexpected server error occurred.'
            : $e->getMessage(),
        'requestId' => Security::requestId(),
    ], 500);
});

// ASVS v5.0 V4.1: Strict Host header & HTTP method validation
Security::validateHostHeader();
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
Security::validateHttpMethod($method);

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$rawPath = parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH) ?: '/';
// Strip leading /api prefix when hosted at https://aranayake.ps.gov.lk/api/...
$route = preg_replace('#^/api(?=/|$)#', '', $rawPath) ?? $rawPath;
$route = '/' . trim($route, '/');

// Route Dispatcher (Strict allowlist)
if ($method === 'GET' && $route === '/health') {
    Security::jsonResponse(['status' => 'ok', 'service' => 'aranayake-ps-news-api']);
}

if ($method === 'GET' && $route === '/news') {
    NewsController::publicIndex();
}

if ($method === 'GET' && preg_match('#^/news/([a-z0-9-]+)$#', $route, $m)) {
    NewsController::publicShow($m[1]);
}

if ($method === 'POST' && $route === '/auth/login') {
    AuthController::login();
}

if ($method === 'POST' && $route === '/auth/logout') {
    AuthController::logout();
}

if ($method === 'POST' && $route === '/auth/logout-all') {
    AuthController::logoutAll();
}

if ($method === 'GET' && $route === '/auth/me') {
    AuthController::me();
}

if ($method === 'GET' && $route === '/auth/sessions') {
    AuthController::listSessions();
}

if ($method === 'DELETE' && preg_match('#^/auth/sessions/(\d+)$#', $route, $m)) {
    AuthController::revokeSession((int) $m[1]);
}

if ($method === 'POST' && $route === '/auth/change-password') {
    AuthController::changePassword();
}

if ($method === 'GET' && $route === '/admin/news') {
    NewsController::adminIndex();
}

if ($method === 'POST' && $route === '/admin/news') {
    NewsController::create();
}

if ($method === 'PUT' && preg_match('#^/admin/news/(\d+)$#', $route, $m)) {
    NewsController::update((int) $m[1]);
}

if ($method === 'DELETE' && preg_match('#^/admin/news/(\d+)$#', $route, $m)) {
    NewsController::delete((int) $m[1]);
}

if ($method === 'GET' && $route === '/banners') {
    BannerController::publicIndex();
}

if ($method === 'GET' && $route === '/admin/banners') {
    BannerController::adminIndex();
}

if ($method === 'POST' && $route === '/admin/banners') {
    BannerController::create();
}

if ($method === 'PUT' && preg_match('#^/admin/banners/(\d+)$#', $route, $m)) {
    BannerController::update((int) $m[1]);
}

if ($method === 'DELETE' && preg_match('#^/admin/banners/(\d+)$#', $route, $m)) {
    BannerController::delete((int) $m[1]);
}

if ($method === 'POST' && $route === '/admin/upload') {
    UploadController::uploadNewsImage();
}

if ($method === 'POST' && $route === '/admin/upload-banner') {
    UploadController::uploadBannerImage();
}

Security::jsonResponse(['error' => 'Endpoint not found.'], 404);
