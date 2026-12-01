# Defense-in-Depth Security Checklist (`aranayake.ps.gov.lk`)

| Threat Vector | Mitigation Implemented |
| :--- | :--- |
| **SQL Injection (1st & 2nd Order)** | 100% native MySQL PDO prepared statements (`PDO::ATTR_EMULATE_PREPARES => false`), explicit `utf8mb4` charset, explicit `PDO::PARAM_INT`/`PARAM_STR` binding, strict `in_array(..., true)` allowlists for categories/status, LIKE wildcard escaping, and least-privilege DB user (`SELECT/INSERT/UPDATE/DELETE` only). |
| **Credential / Secret Exposure** | `.env` stored outside `public_html`; `.htaccess` denies dotfiles and internal PHP directories (`config/`, `controllers/`, `middleware/`); `.gitignore` excludes all `.env` files. |
| **XSS & Token Theft** | React auto-escaping everywhere (zero unsafe `dangerouslySetInnerHTML`); strict Content Security Policy (CSP) header in `frontend/public/.htaccess`; JWT stored in `HttpOnly`, `Secure`, `SameSite=Strict` cookies inaccessible to JavaScript. |
| **CSRF Attacks** | Double-submit `aps_csrf_token` cookie verified against `X-CSRF-Token` header via constant-time `hash_equals()` on every `POST`, `PUT`, and `DELETE` endpoint. |
| **Brute-Force Login** | MySQL-backed `login_attempts` rate limiter (IP SHA-256 hash + username, max 5 failures per 15 min) + constant-time `password_verify()` even for non-existent users + Argon2id hashing. |
| **Malicious Image Uploads** | Magic-byte check (`finfo_file` + `getimagesize`), 5 MB size cap, SVG/PHP rejected, full pixel re-encoding via PHP GD (strips EXIF & destroys embedded scripts), random filenames, and `php_flag engine off` inside `uploads/.htaccess`. |
| **Legacy WordPress Vulnerabilities** | Completely eliminated (`xmlrpc.php`, `wp-login.php`, Elementor, third-party plugins retired). |
