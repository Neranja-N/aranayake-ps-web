-- ============================================================================
-- Aranayake Pradeshiya Sabha (aranayake.ps.gov.lk)
-- Hardened News & Admin Portal Database Schema (OWASP ASVS v5.0 Level 3)
-- Charset: utf8mb4 (Full Sinhala, Tamil, English & Unicode support)
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+05:30';

-- 1. Authorized Staff Accounts (News Editors / Admins)
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(60) NOT NULL,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'editor') NOT NULL DEFAULT 'editor',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login_at` DATETIME NULL DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_users_username` (`username`),
  UNIQUE KEY `uq_admin_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Trilingual News, Public Notices, Tenders & Community Projects
CREATE TABLE IF NOT EXISTS `news_posts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(160) NOT NULL,
  `category` ENUM('news', 'notice', 'tender', 'project') NOT NULL DEFAULT 'news',
  `title_si` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL DEFAULT '',
  `title_ta` VARCHAR(255) NOT NULL DEFAULT '',
  `excerpt_si` TEXT NOT NULL,
  `excerpt_en` TEXT NULL,
  `excerpt_ta` TEXT NULL,
  `content_si` MEDIUMTEXT NOT NULL,
  `content_en` MEDIUMTEXT NULL,
  `content_ta` MEDIUMTEXT NULL,
  `cover_image` VARCHAR(255) NULL DEFAULT NULL,
  `gallery_images` TEXT NULL DEFAULT NULL,
  `youtube_url` VARCHAR(255) NULL DEFAULT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
  `published_at` DATETIME NULL DEFAULT NULL,
  `author_id` INT UNSIGNED NULL DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_news_posts_slug` (`slug`),
  KEY `idx_news_status_pub` (`status`, `published_at` DESC),
  KEY `idx_news_category_pub` (`category`, `status`, `published_at` DESC),
  CONSTRAINT `fk_news_author`
    FOREIGN KEY (`author_id`) REFERENCES `admin_users` (`id`)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Brute-Force Login Rate Limiter Table
CREATE TABLE IF NOT EXISTS `login_attempts` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ip_hash` CHAR(64) NOT NULL,
  `username` VARCHAR(60) NOT NULL,
  `attempted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_login_attempts_ip_time` (`ip_hash`, `attempted_at`),
  KEY `idx_login_attempts_user_time` (`username`, `attempted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. OWASP ASVS v5.0 L3 Server-Side Opaque Session Registry
-- Stores ONLY SHA-256 hashes of 256-bit opaque tokens (never plaintext tokens).
CREATE TABLE IF NOT EXISTS `admin_sessions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `token_hash` CHAR(64) NOT NULL,
  `csrf_nonce` CHAR(32) NOT NULL,
  `ip_hash` CHAR(64) NOT NULL,
  `ua_hash` CHAR(64) NOT NULL,
  `user_agent_label` VARCHAR(120) NOT NULL DEFAULT 'Unknown Browser',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_seen_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `expires_at` DATETIME NOT NULL,
  `revoked_at` DATETIME NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_sessions_token_hash` (`token_hash`),
  KEY `idx_admin_sessions_user_active` (`user_id`, `revoked_at`, `expires_at`),
  CONSTRAINT `fk_admin_sessions_user`
    FOREIGN KEY (`user_id`) REFERENCES `admin_users` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. OWASP ASVS v5.0 L3 Global API Rate Limiter (Per-IP / Per-User Action Buckets)
CREATE TABLE IF NOT EXISTS `api_rate_limits` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `bucket_key` CHAR(64) NOT NULL,
  `action` VARCHAR(40) NOT NULL,
  `hit_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_api_rate_limits_bucket_time` (`bucket_key`, `action`, `hit_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Creative Sitewide Popups & Announcement Ribbons
CREATE TABLE IF NOT EXISTS `popup_banners` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `display_mode` ENUM('popup', 'ribbon') NOT NULL DEFAULT 'popup',
  `badge_si` VARCHAR(80) NOT NULL DEFAULT '',
  `badge_en` VARCHAR(80) NOT NULL DEFAULT '',
  `badge_ta` VARCHAR(80) NOT NULL DEFAULT '',
  `title_si` VARCHAR(200) NOT NULL,
  `title_en` VARCHAR(200) NOT NULL DEFAULT '',
  `title_ta` VARCHAR(200) NOT NULL DEFAULT '',
  `subtitle_si` VARCHAR(400) NOT NULL DEFAULT '',
  `subtitle_en` VARCHAR(400) NOT NULL DEFAULT '',
  `subtitle_ta` VARCHAR(400) NOT NULL DEFAULT '',
  `image_url` VARCHAR(255) NULL DEFAULT NULL,
  `cta_label_si` VARCHAR(80) NOT NULL DEFAULT '',
  `cta_label_en` VARCHAR(80) NOT NULL DEFAULT '',
  `cta_label_ta` VARCHAR(80) NOT NULL DEFAULT '',
  `cta_url` VARCHAR(255) NULL DEFAULT NULL,
  `frequency` ENUM('session', 'daily', 'always') NOT NULL DEFAULT 'session',
  `priority` TINYINT UNSIGNED NOT NULL DEFAULT 10,
  `starts_at` DATETIME NULL DEFAULT NULL,
  `ends_at` DATETIME NULL DEFAULT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `author_id` INT UNSIGNED NULL DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_popup_banners_active_mode` (`is_active`, `display_mode`, `priority`, `id`),
  KEY `idx_popup_banners_schedule` (`starts_at`, `ends_at`),
  CONSTRAINT `fk_popup_banners_author`
    FOREIGN KEY (`author_id`) REFERENCES `admin_users` (`id`)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SECURITY NOTE (LEAST-PRIVILEGE HOSTINGER DB USER):
-- In Hostinger hPanel -> Databases -> MySQL Databases:
-- 1. Create a dedicated database (e.g. u337087169_aranayakdb).
-- 2. Create a dedicated user ONLY for this News API.
-- 3. After importing this schema.sql, restrict the runtime DB user to ONLY:
--    SELECT, INSERT, UPDATE, DELETE
--    (Revoke DROP, ALTER, CREATE, INDEX, REFERENCES, FILE, GRANT).
-- ============================================================================
