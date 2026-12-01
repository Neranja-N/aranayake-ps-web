<?php
declare(strict_types=1);

/**
 * CLI-only utility to seed authentic Aranayake PS news posts into MySQL (idempotent).
 */
if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('CLI only.');
}

require_once dirname(__DIR__) . '/config/env.php';
require_once dirname(__DIR__) . '/config/database.php';

Env::load();

$adminRow = Database::query('SELECT id FROM admin_users ORDER BY id ASC LIMIT 1')->fetch();
$authorId = is_array($adminRow) ? (int) $adminRow['id'] : null;

$posts = [
    [
        'slug' => 'dippitiya-public-market-complex-opened',
        'category' => 'project',
        'title_si' => 'අරණායක ප්‍රාදේශීය සභාවේ දිප්පිටිය පොදු වෙළඳ සංකීර්ණය ජනතා අයිතියට පත් කරන ලදි',
        'title_en' => 'Dippitiya Public Market Complex Officially Opened to the Public',
        'title_ta' => 'திப்பிட்டிய பொது வர்த்தக வளாகம் பொதுமக்கள் பாவனைக்காகத் திறந்து வைக்கப்பட்டது',
        'excerpt_si' => 'රාජ්‍ය පරිපාලන හා පළාත් පාලන අමාත්‍යාංශයේ සහ අරණායක ප්‍රාදේශීය සභාවේ මූල්‍ය දායකත්වයෙන් ඉඳිකරන ලද නව දිප්පිටිය පොදු වෙළඳ සංකීර්ණය ජනතා අයිතියට පත් කෙරිණි.',
        'excerpt_en' => 'Jointly funded by the Ministry of Local Government and Aranayake Pradeshiya Sabha, the modernized Dippitiya Public Market Complex was officially vested in the public.',
        'excerpt_ta' => 'உள்ளூராட்சி அமைச்சு மற்றும் அரநாயக்க பிரதேச சபையின் நிதிப் பங்களிப்பில் அமைக்கப்பட்ட திப்பிட்டிய பொது வர்த்தக வளாகம் மக்கள் பாவனைக்கு வழங்கப்பட்டது.',
        'content_si' => "රාජ්‍ය පරිපාලන, ස්වදේශ කටයුතු, පළාත් සභා හා පළාත් පාලන අමාත්‍යාංශයේ සහ අරණායක ප්‍රාදේශීය සභාවේ ඒකාබද්ධ මූල්‍ය දායකත්වයෙන් ඉඳිකරන ලද දිප්පිටිය පොදු වෙළඳ සංකීර්ණය සබරගමුව පළාත් ගරු ආණ්ඩුකාරවර අධිනීතිඥ නවීන් දිසානායක මැතිතුමාගේ සුරතින් ජනතා අයිතියට පත් කරන ලදී.\n\nමෙම නව වෙළඳ සංකීර්ණය හරහා ප්‍රදේශයේ ව්‍යාපාරික ප්‍රජාවට නවීන පහසුකම් සහිත වෙළඳ කුටි හිමිවන අතර පාරිභෝගික ජනතාවට වඩාත් පිරිසිදු හා පහසු පරිසරයකින් දෛනික අවශ්‍යතා සපුරා ගැනීමට හැකි වේ.",
        'content_en' => "Constructed with joint financial contribution from the Ministry of Local Government and Aranayake Pradeshiya Sabha, the modern Dippitiya Public Market Complex was officially declared open to the public.\n\nThe facility equips local entrepreneurs and small-scale farmers with clean, structured commercial stalls while providing residents of Aranayake a convenient, well-organized marketplace.",
        'content_ta' => "பொது நிருவாக மற்றும் உள்ளூராட்சி அமைச்சு மற்றும் அரநாயக்க பிரதேச சபையின் இணைந்த நிதிப் பங்களிப்பில் நிர்மாணிக்கப்பட்ட திப்பிட்டிய பொது வர்த்தக வளாகம் உத்தியோகபூர்வமாகத் திறந்து வைக்கப்பட்டது.",
        'cover_image' => '/assets/images/news-dippitiya-market.jpg',
        'is_featured' => 1,
        'published_at' => '2024-12-12 06:43:00',
    ],
    [
        'slug' => 'supplier-and-contractor-registration-notice',
        'category' => 'tender',
        'title_si' => 'සැපයුම්කරුවන් හා කොන්ත්‍රාත්කරුවන් ලියාපදිංචි කිරීමේ නිවේදනය',
        'title_en' => 'Public Notice: Registration of Suppliers & Contractors',
        'title_ta' => 'பொது அறிவித்தல்: விநியோகஸ்தர்கள் மற்றும் ஒப்பந்தக்காரர்கள் பதிவு',
        'excerpt_si' => 'අරණායක ප්‍රාදේශීය සභාවට අවශ්‍ය භාණ්ඩ හා සේවා සැපයීම සඳහා පිළිගත් නිෂ්පාදකයින්, සැපයුම්කරුවන් හා කොන්ත්‍රාත්කරුවන් ලියාපදිංචි කිරීම සඳහා අයදුම්පත් කැඳවනු ලැබේ.',
        'excerpt_en' => 'Applications are invited from qualified manufacturers, suppliers, and civil contractors for official annual registration with Aranayake Pradeshiya Sabha.',
        'excerpt_ta' => 'அரநாயக்க பிரதேச சபைக்குத் தேவையான பொருட்கள் மற்றும் சேவைகளை வழங்குவதற்கான விநியோகஸ்தர்கள் மற்றும் ஒப்பந்தக்காரர்களிடமிருந்து விண்ணப்பங்கள் கோரப்படுகின்றன.',
        'content_si' => "අරණායක ප්‍රාදේශීය සභාවට අවශ්‍ය භාණ්ඩ හා සේවා සැපයීම සඳහා කැමැත්තක් දක්වන පිළිගත් නිෂ්පාදකයින්, සැපයුම්කරුවන් හා කොන්ත්‍රාත්කරුවන් ලියාපදිංචි කිරීම සඳහා අයදුම්පත් කැඳවනු ලැබේ.\n\nඑක් එක් විෂය සඳහා ආපසු නොගෙවන රු. 1,000.00 ක ලියාපදිංචි ගාස්තුවක් කාර්යාල වේලාවන් තුළ මුදලින් හෝ චෙක්පතකින් ගෙවිය හැකිය.",
        'content_en' => "Applications are invited from recognized manufacturers, suppliers, and contractors wishing to register for supplying goods and services to Aranayake Pradeshiya Sabha.\n\nA non-refundable fee of Rs. 1,000.00 per category applies.",
        'content_ta' => "அரநாயக்க பிரதேச சபைக்குப் பொருட்கள் மற்றும் சேவைகளை வழங்க விருப்பமுள்ள அங்கீகரிக்கப்பட்ட விநியோகஸ்தர்கள் மற்றும் ஒப்பந்தக்காரர்களிடமிருந்து விண்ணப்பங்கள் கோரப்படுகின்றன.",
        'cover_image' => '/assets/images/news-supplier-notice.jpg',
        'is_featured' => 0,
        'published_at' => '2024-12-11 15:34:00',
    ],
    [
        'slug' => 'dengue-prevention-dippitiya-drainage-drive',
        'category' => 'news',
        'title_si' => 'ඩෙංගු මර්දන වැඩසටහනට සමගාමීව දිප්පිටිය නගරයේ කාණු පද්ධතිය පිරිසිදු කිරීමේ ඒකාබද්ධ වැඩසටහන',
        'title_en' => 'Joint Dengue Prevention & Dippitiya Town Drainage Cleaning Drive',
        'title_ta' => 'டெங்கு ஒழிப்பு மற்றும் திப்பிட்டிய நகர வடிகால் சுத்திகரிப்பு கூட்டுத் திட்டம்',
        'excerpt_si' => 'අරණායක ප්‍රාදේශීය සභාව, සෞඛ්‍ය වෛද්‍ය නිලධාරී කාර්යාලය, ප්‍රාදේශීය ලේකම් කාර්යාලය සහ පොලිසිය එක්ව දිප්පිටිය නගරය පිරිසිදු කිරීමේ ඒකාබද්ධ මෙහෙයුමක් දියත් කරන ලදි.',
        'excerpt_en' => 'A joint public health campaign led by Aranayake PS alongside the MOH office, Divisional Secretariat, and Police cleared storm drains across Dippitiya town.',
        'excerpt_ta' => 'அரநாயக்க பிரதேச சபை, சுகாதார வைத்திய அதிகாரி அலுவலகம் மற்றும் பொலிஸார் இணைந்து திப்பிட்டிய நகர வடிகால்களை சுத்திகரிக்கும் திட்டத்தை முன்னெடுத்தனர்.',
        'content_si' => "ඩෙංගු මර්දන වැඩසටහනට සමගාමීව දිප්පිටිය නගරයේ කාණු පද්ධතිය පිරිසිදු කිරීමේ ඒකාබද්ධ වැඩසටහනක් අරණායක ප්‍රාදේශීය සභාව විසින් සෞඛ්‍ය වෛද්‍ය නිලධාරී කාර්යාලය, ප්‍රාදේශීය ලේකම් කාර්යාලය සහ අරණායක පොලිසිය යන රාජ්‍ය ආයතනවල සහයෝගයෙන් සාර්ථකව සිදු කරන ලදී.",
        'content_en' => "In alignment with the district dengue eradication initiative, Aranayake Pradeshiya Sabha partnered with the MOH office, Divisional Secretariat, and Sri Lanka Police to conduct a comprehensive town drainage clearing operation in Dippitiya.",
        'content_ta' => "டெங்கு ஒழிப்புத் திட்டத்திற்கு இணையாக திப்பிட்டிய நகர வடிகால் அமைப்பைச் சுத்திகரிக்கும் கூட்டுத் திட்டம் வெற்றிகரமாக நடாத்தப்பட்டது.",
        'cover_image' => '/assets/images/news-dengue-drains.jpg',
        'is_featured' => 0,
        'published_at' => '2024-12-12 06:47:00',
    ],
    [
        'slug' => 'non-biodegradable-waste-recycling-program',
        'category' => 'notice',
        'title_si' => 'නොදිරන කසල එකතු කිරීමේ සහ ප්‍රතිචක්‍රීකරණ වැඩසටහනක් අරණායක ප්‍රාදේශීය සභාවේ මූලිකත්වයෙන්',
        'title_en' => 'Non-Biodegradable Waste Collection & Recycling Initiative Launched',
        'title_ta' => 'மக்காத கழிவுகளைச் சேகரித்து மீள்சுழற்சி செய்யும் திட்டம் ஆரம்பம்',
        'excerpt_si' => 'ප්ලාස්ටික්, පොලිතීන් සහ නොදිරන අපද්‍රව්‍ය විධිමත්ව එක්රැස් කර ප්‍රතිචක්‍රීකරණයට යොමු කිරීමේ ප්‍රජා වැඩසටහනක් PHI නිලධාරීන්ගේ අධීක්ෂණයෙන් ක්‍රියාත්මක විය.',
        'excerpt_en' => 'Organized by Aranayake Pradeshiya Sabha under Public Health Inspector supervision to segregate and recycle plastics and polythene sustainably.',
        'excerpt_ta' => 'பொதுச் சுகாதார பரிசோதகர்களின் மேற்பார்வையின் கீழ் பிளாஸ்டிக் மற்றும் பொலித்தீன் கழிவுகளை மீள்சுழற்சி செய்யும் திட்டம் முன்னெடுக்கப்பட்டது.',
        'content_si' => "නොදිරන කසල එකතු කිරීමේ විශේෂ වැඩසටහනක් අරණායක ප්‍රාදේශීය සභාවේ මූලිකත්වයෙන් හා සෞඛ්‍ය වෛද්‍ය නිලධාරී කාර්යාලයේ මහජන සෞඛ්‍ය පරීක්ෂක මහතුන්ගේ අධීක්ෂණය යටතේ සාර්ථකව සිදු කෙරිණි.",
        'content_en' => "Led by Aranayake Pradeshiya Sabha under PHI supervision, separated plastics, glass, and polythene were channeled directly to certified recycling partners.",
        'content_ta' => "அரநாயக்க பிரதேச சபையின் ஏற்பாட்டில் மக்காத கழிவுகளைத் தரம் பிரித்து சேகரிக்கும் திட்டம் வெற்றிகரமாக நடைபெற்றது.",
        'cover_image' => '/assets/images/news-waste-collection.jpg',
        'is_featured' => 0,
        'published_at' => '2024-12-12 06:44:00',
    ],
    [
        'slug' => 'community-blood-donation-campaign',
        'category' => 'news',
        'title_si' => 'අරණායක ප්‍රාදේශීය සභාව මගින් සංවිධානය කළ වාර්ෂික ලේ දන්දීමේ වැඩසටහන',
        'title_en' => 'Community Blood Donation Campaign by Aranayake Pradeshiya Sabha',
        'title_ta' => 'அரநாயக்க பிரதேச சபையினால் ஏற்பாடு செய்யப்பட்ட இரத்த தான முகாம்',
        'excerpt_si' => 'ප්‍රාදේශීය රෝහල්වල හදිසි රුධිර අවශ්‍යතා සපුරාලීම සඳහා ජාතික රුධිර පාරවිලයන සේවාව සමඟ එක්ව සංවිධානය කළ ලේ දන්දීමේ කඳවුර සාර්ථකව පැවැත්විණි.',
        'excerpt_en' => 'Organized in collaboration with the National Blood Transfusion Service to bolster emergency blood reserves for regional hospitals.',
        'excerpt_ta' => 'பிராந்திய வைத்தியசாலைகளின் அவசர இரத்தத் தேவையைப் பூர்த்தி செய்ய தேசிய இரத்த மாற்றீட்டுச் சேவையுடன் இணைந்து இரத்த தான முகாம் நடத்தப்பட்டது.',
        'content_si' => "ප්‍රජා සේවයේ සහ සහයෝගීතාවයේ ආකල්පයෙන් අරණායක ප්‍රාදේශීය සභාව විසින් ජාතික රුධිර පාරවිලයන සේවාව සමඟ එක්ව සංවිධානය කළ ලේ දන්දීමේ වැඩසටහන සාර්ථකව පැවැත්විණි.",
        'content_en' => "In partnership with the National Blood Transfusion Service, Aranayake Pradeshiya Sabha hosted a community blood donation camp with strong participation from residents and staff.",
        'content_ta' => "தேசிய இரத்த மாற்றீட்டுச் சேவையுடன் இணைந்து அரநாயக்க பிரதேச சபை நடத்திய இரத்த தான முகாமில் பொதுமக்கள் ஆர்வத்துடன் பங்கேற்றனர்.",
        'cover_image' => '/assets/images/news-blood-donation.jpg',
        'is_featured' => 0,
        'published_at' => '2024-06-09 14:44:00',
    ],
];

$inserted = 0;
foreach ($posts as $p) {
    $exists = Database::query('SELECT id FROM news_posts WHERE slug = :slug LIMIT 1', ['slug' => $p['slug']])->fetch();
    if (is_array($exists)) {
        continue;
    }
    Database::query(
        'INSERT INTO news_posts
         (slug, category, title_si, title_en, title_ta, excerpt_si, excerpt_en, excerpt_ta,
          content_si, content_en, content_ta, cover_image, is_featured, status, published_at, author_id)
         VALUES
         (:slug, :category, :title_si, :title_en, :title_ta, :excerpt_si, :excerpt_en, :excerpt_ta,
          :content_si, :content_en, :content_ta, :cover_image, :is_featured, :status, :published_at, :author_id)',
        [
            'slug'         => $p['slug'],
            'category'     => $p['category'],
            'title_si'     => $p['title_si'],
            'title_en'     => $p['title_en'],
            'title_ta'     => $p['title_ta'],
            'excerpt_si'   => $p['excerpt_si'],
            'excerpt_en'   => $p['excerpt_en'],
            'excerpt_ta'   => $p['excerpt_ta'],
            'content_si'   => $p['content_si'],
            'content_en'   => $p['content_en'],
            'content_ta'   => $p['content_ta'],
            'cover_image'  => $p['cover_image'],
            'is_featured'  => $p['is_featured'],
            'status'       => 'published',
            'published_at' => $p['published_at'],
            'author_id'    => $authorId,
        ]
    );
    $inserted++;
}

echo "Seeded {$inserted} news post(s) into MySQL.\n";
