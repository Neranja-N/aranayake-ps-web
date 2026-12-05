-- ============================================================================
-- Aranayake Pradeshiya Sabha — Popup & Announcement Banners Migration
-- OWASP ASVS v5.0 Level 3 Compliant (Safe non-destructive migration)
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+05:30';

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

-- Seed 3 initial creative sample banners ONLY if table is currently empty
INSERT INTO `popup_banners`
  (`display_mode`, `badge_si`, `badge_en`, `badge_ta`, `title_si`, `title_en`, `title_ta`,
   `subtitle_si`, `subtitle_en`, `subtitle_ta`, `image_url`,
   `cta_label_si`, `cta_label_en`, `cta_label_ta`, `cta_url`,
   `frequency`, `priority`, `starts_at`, `ends_at`, `is_active`)
SELECT * FROM (
  SELECT
    'popup' AS display_mode,
    'විශේෂ බදු සහනය • 10% වට්ටම' AS badge_si,
    'Special Tax Rebate • 10% Discount' AS badge_en,
    'சிறப்பு வரிச் சலுகை • 10% தள்ளுபடி' AS badge_ta,
    'වාර්ෂික වරිපනම් බදු ගෙවීමේදී 10% විශේෂ වට්ටමක්!' AS title_si,
    'Enjoy 10% Discount on Annual Assessment Tax Payments!' AS title_en,
    'வருடாந்த மதிப்பீட்டு வரி செலுத்துதலில் 10% சிறப்புத் தள்ளுபடி!' AS title_ta,
    'ජනවාරි 31 ට පෙර සම්පූර්ණ වාර්ෂික වරිපනම් බදු ගෙවා 10% වට්ටමක් හිමිකර ගන්න. කාර්යාලයට නොපැමිණ eLG මාර්ගගත පද්ධතියෙන් 24×7 ආරක්ෂිතව ගෙවිය හැක.' AS subtitle_si,
    'Pay your full annual assessment tax before January 31 to receive a 10% early-bird rebate. Pay securely 24×7 via our official eLG online payment portal.' AS subtitle_en,
    'ஜனவரி 31 இற்கு முன் முழு வருடாந்த வரியைச் செலுத்தி 10% தள்ளுபடியைப் பெறுங்கள். eLG இணையவழி தளத்தில் 24×7 பாதுகாப்பாகச் செலுத்தலாம்.' AS subtitle_ta,
    '/assets/images/banner-tax-discount-10.jpg' AS image_url,
    'මාර්ගගතව ගෙවන්න' AS cta_label_si,
    'Pay Online Now' AS cta_label_en,
    'இணையவழியில் செலுத்துக' AS cta_label_ta,
    '/pay-online' AS cta_url,
    'session' AS frequency,
    1 AS priority,
    NULL AS starts_at,
    NULL AS ends_at,
    1 AS is_active
  UNION ALL
  SELECT
    'popup',
    'නව වසර 2027 • අරණායක ප්‍රාදේශීය සභාව',
    'New Year 2027 • Aranayake Pradeshiya Sabha',
    'புத்தாண்டு 2027 • அரநாயக்க பிரதேச சபை',
    'සැමට සාමය සතුට පිරි සුබ නව වසරක් වේවා — 2027!',
    'Wishing You a Peaceful & Prosperous New Year 2027!',
    'அனைவருக்கும் அமைதியும் வளமும் நிறைந்த இனிய புத்தாண்டு 2027!',
    'අරණායක බල ප්‍රදේශයේ සියලුම පුරවැසියන්ට සෞභාග්‍යමත්, සුරක්ෂිත හා සංවර්ධිත නව වසරකට අරණායක ප්‍රාදේශීය සභාවේ උණුසුම් සුබ පැතුම්!' ,
    'Warm New Year 2027 wishes from the Chairperson, Secretary, and Staff of Aranayake Pradeshiya Sabha to all citizens across our 118.84 km² division.',
    'அரநாயக்க பிரதேச சபையின் தலைவர், செயலாளர் மற்றும் பணியாளர்களின் மனமார்ந்த 2027 புத்தாண்டு நல்வாழ்த்துக்கள்!',
    '/assets/images/banner-new-year-2027.jpg',
    'නවතම ප්‍රවෘත්ති බලන්න',
    'View Council News',
    'செய்திகளைக் காண்க',
    '/news',
    'session',
    2,
    NULL,
    NULL,
    1
  UNION ALL
  SELECT
    'ribbon',
    'විශේෂ නිවේදනය',
    'Public Notice',
    'முக்கிய அறிவிப்பு',
    'වාර්ෂික වරිපනම් බදු 10% වට්ටම දැන් ක්‍රියාත්මකයි — කාර්යාලයට නොපැමිණ 24×7 මාර්ගගතව ගෙවන්න.',
    '10% Annual Assessment Tax Discount Now Active — Settle your property rates securely 24×7 online.',
    'வருடாந்த மதிப்பீட்டு வரி 10% தள்ளுபடி நடைமுறையில் உள்ளது — 24×7 இணையவழியில் செலுத்துங்கள்.',
    '',
    '',
    '',
    NULL,
    'මාර්ගගත ගෙවීම්',
    'Pay Online',
    'கட்டணம் செலுத்துக',
    '/pay-online',
    'session',
    1,
    NULL,
    NULL,
    1
) AS seed_rows
WHERE NOT EXISTS (SELECT 1 FROM `popup_banners` LIMIT 1);
