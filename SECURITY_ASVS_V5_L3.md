# Aranayake Pradeshiya Sabha Web Portal — OWASP ASVS v5.0 Level 3 Security Standard

All current and future development on `aranayake.ps.gov.lk` **MUST** follow these mandatory OWASP ASVS v5.0 Level 3 controls.

---

## 1. Session Management (ASVS v5.0 V7 / v4 V3 — Level 3)
- **Server-Side Opaque Sessions Only:** Never store stateless JWTs in `localStorage`, `sessionStorage`, or cookies. All authenticated sessions MUST use 256-bit CSPRNG opaque tokens (`random_bytes(32)`) whose keyed SHA-256 hash (`hash_hmac('sha256', ...)`) is persisted in `admin_sessions`.
- **Hardened Cookie Flags:** Production cookies MUST use the `__Host-` prefix (`__Host-aps_session`, `__Host-aps_csrf`) with `Secure`, `SameSite=Strict`, `Path=/`, and NO `Domain` attribute. Auth cookies MUST set `HttpOnly=true`.
- **Mandatory Timeouts & Concurrency Cap:**
  - Idle timeout: **15 minutes** (`SESSION_IDLE_TIMEOUT_SECONDS=900`).
  - Absolute max lifetime: **4 hours** (`SESSION_ABSOLUTE_TIMEOUT_SECONDS=14400`).
  - Max concurrent active sessions per account: **3** (oldest auto-revoked).
- **Session Binding & Instant Revocation:**
  - Every request verifies `revoked_at IS NULL`, active user status, idle timeout, absolute timeout, and User-Agent fingerprint (`ua_hash`). Mismatches immediately revoke the session server-side.
  - `POST /api/auth/logout`, `POST /api/auth/logout-all`, and `DELETE /api/auth/sessions/{id}` immediately revoke sessions server-side.
- **Session-Bound HMAC CSRF:** All state-changing endpoints (`POST`, `PUT`, `DELETE`) MUST call `AuthMiddleware::requireAuthAndCsrf()`, verifying `X-CSRF-Token` against `nonce.hmac_sha256(sessionTokenHash|nonce, CSRF_HMAC_SECRET)`.

---

## 2. Access Control & Authorization (ASVS v5.0 V8 / v4 V4 — Level 3)
- **Centralized Deny-By-Default RBAC:** Every protected controller action MUST call `Authorization::requirePermission()` or a domain policy method (e.g., `Authorization::requireNewsWritePolicy()`) in `backend/middleware/authorization.php`. Unlisted permissions are denied by default (`403`).
- **Object-Level Authorization (BOLA / IDOR Defense):** Every `PUT`/`DELETE` on a user-owned resource (`news_posts`, `admin_sessions`) MUST enforce object ownership in SQL or policy checks (`editor` can only modify drafts they authored; only `admin` can publish, feature, or delete posts; users can only revoke their own sessions).
- **Zero Production Backdoors:** Demo/offline fallback logic MUST remain strictly gated behind `import.meta.env.DEV` so production bundles contain zero hardcoded credentials.

---

## 3. Input Validation, API Hardening & File Uploads (ASVS v5.0 V2, V4, V5 / v4 V5 & V12 — Level 3)
- **Strict SQL Parameterization:** Every database query MUST use native PDO prepared statements (`PDO::ATTR_EMULATE_PREPARES => false`). Never interpolate variables into SQL.
- **Host Header & HTTP Method Allowlists:** Every request MUST pass `Security::validateHostHeader()` and `Security::validateHttpMethod()`.
- **Strict JSON & Query Schema Allowlists:**
  - State-changing JSON endpoints MUST call `Security::getJsonBody()` (exact `application/json`, max 256 KB, max depth 16) followed by `Security::assertAllowedKeys()` to reject mass-assignment / unexpected properties (`422`).
  - Public GET endpoints MUST call `Security::assertAllowedQueryKeys()` and reject invalid enum/pagination inputs with `400` (never silently coerce invalid values).
- **Global Rate Limiting:** All public and protected endpoints MUST enforce database-backed rate limits via `Security::enforceRateLimit()` (returning `429` + `Retry-After`).
- **Hardened File Uploads (`UploadController.php` & `uploads/.htaccess`):**
  - Require `multipart/form-data`, single file field, `≤ 5 MB`, safe filename (no `..`, null bytes, or double dangerous extensions).
  - Require **3-way MIME consensus** (`finfo_file()` + `getimagesize()` + declared extension) for `image/jpeg`, `image/png`, `image/webp` only.
  - Enforce **decompression-bomb dimension ceilings** (`50×50` to `6000×6000`, max `25 MP`) before decoding.
  - Re-encode every image into a fresh GD canvas (stripping EXIF/GPS/IPTC/polyglots) and save under a 128-bit random hex filename (`0644`). Fail closed in production if GD is unavailable.
  - Serve uploads from a **deny-by-default** directory (`php_flag engine off`, `CSP: default-src 'none'; sandbox`, `Cross-Origin-Resource-Policy: same-origin`, `X-Content-Type-Options: nosniff`).
- **Strict Security Headers:** Strip `X-Powered-By`/`Server`, enforce `HSTS (includeSubDomains; preload)`, `COOP: same-origin`, `CORP: same-origin`, `X-Frame-Options: DENY`, and explicit CSP with `frame-ancestors 'none'` and `upgrade-insecure-requests`.

---

## 4. Deferred / Production Deployment Checklist
- **Deferred (Next Security Phase):** TOTP Multi-Factor Authentication (MFA / 2FA) for admin accounts + hash-chained `security_audit_logs` table (ASVS v5.0 V6 & V16).
- **Hostinger Production Checklist:**
  1. Run `backend/database/migration_asvs_v5_l3.sql` in Hostinger phpMyAdmin before pushing this release live.
  2. Set separate 64-hex random `SESSION_HMAC_SECRET` and `CSRF_HMAC_SECRET` in Hostinger `.env` (outside `public_html`), plus `ALLOWED_HOSTS=aranayake.ps.gov.lk,www.aranayake.ps.gov.lk`.
  3. Restrict the Hostinger MySQL runtime user to `SELECT, INSERT, UPDATE, DELETE` only.
  4. Place Cloudflare (Strict Full SSL + TLS 1.3 + WAF) in front of `aranayake.ps.gov.lk`.
