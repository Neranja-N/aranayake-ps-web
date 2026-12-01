<?php
declare(strict_types=1);

/**
 * Aranayake Pradeshiya Sabha — Hardened News API Front Controller
 * Works identically in local dev (backend/public/) and deployed flat Hostinger (public_html/api/).
 */

// Resolve base directory cleanly whether deployed flat or nested in backend/public
$baseDir = is_dir(__DIR__ . '/config') ? __DIR__ : dirname(__DIR__);

require_once $baseDir . '/config/env.php';
require_once $baseDir . '/config/security.php';
require_once $baseDir . '/controllers/AuthController.php';
require_once $baseDir . '/controllers/NewsController.php';
require_once $baseDir . '/controllers/UploadController.php';

Env::load();
Security::sendHeaders();

// Never leak PHP stack traces or SQL internals in production
ini_set('display_errors', Env::isProduction() ? '0' : '1');
error_reporting(E_ALL);

set_exception_handler(static function (Throwable $e): void {
    error_log('[AranayakePS-API] ' . $e->getMessage());
    Security::jsonResponse([
        'error' => Env::isProduction()
            ? 'An unexpected server error occurred.'
            : $e->getMessage(),
    ], 500);
});

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$rawPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
// Strip leading /api prefix when hosted at https://aranayake.ps.gov.lk/api/...
$route = preg_replace('#^/api(?=/|$)#', '', $rawPath) ?? $rawPath;
$route = '/' . trim($route, '/');

// Route Dispatcher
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

if ($method === 'GET' && $route === '/auth/me') {
    AuthController::me();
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

if ($method === 'POST' && $route === '/admin/upload') {
    UploadController::uploadNewsImage();
}

Security::jsonResponse(['error' => 'Endpoint not found.'], 404);
