import type { PopupBanner } from '../types';

export const seedBanners: PopupBanner[] = [
  {
    id: 1,
    display_mode: 'popup',
    badge_si: 'විශේෂ බදු සහනය • 10% වට්ටම',
    badge_en: 'Special Tax Rebate • 10% Discount',
    badge_ta: 'சிறப்பு வரிச் சலுகை • 10% தள்ளுபடி',
    title_si: 'වාර්ෂික වරිපනම් බදු ගෙවීමේදී 10% විශේෂ වට්ටමක්!',
    title_en: 'Enjoy 10% Discount on Annual Assessment Tax Payments!',
    title_ta: 'வருடாந்த மதிப்பீட்டு வரி செலுத்துதலில் 10% சிறப்புத் தள்ளுபடி!',
    subtitle_si:
      'ජනවාරි 31 ට පෙර සම්පූර්ණ වාර්ෂික වරිපනම් බදු ගෙවා 10% වට්ටමක් හිමිකර ගන්න. කාර්යාලයට නොපැමිණ eLG මාර්ගගත පද්ධතියෙන් 24×7 ආරක්ෂිතව ගෙවිය හැක.',
    subtitle_en:
      'Pay your full annual assessment tax before January 31 to receive a 10% early-bird rebate. Pay securely 24×7 via our official eLG online payment portal.',
    subtitle_ta:
      'ஜனவரி 31 இற்கு முன் முழு வருடாந்த வரியைச் செலுத்தி 10% தள்ளுபடியைப் பெறுங்கள். eLG இணையவழி தளத்தில் 24×7 பாதுகாப்பாகச் செலுத்தலாம்.',
    image_url: '/assets/images/banner-tax-discount-10.jpg',
    cta_label_si: 'මාර්ගගතව ගෙවන්න',
    cta_label_en: 'Pay Online Now',
    cta_label_ta: 'இணையவழியில் செலுத்துக',
    cta_url: '/pay-online',
    frequency: 'session',
    priority: 1,
    starts_at: null,
    ends_at: null,
    is_active: true,
  },
  {
    id: 2,
    display_mode: 'popup',
    badge_si: 'නව වසර 2027 • අරණායක ප්‍රාදේශීය සභාව',
    badge_en: 'New Year 2027 • Aranayake Pradeshiya Sabha',
    badge_ta: 'புத்தாண்டு 2027 • அரநாயக்க பிரதேச சபை',
    title_si: 'සැමට සාමය සතුට පිරි සුබ නව වසරක් වේවා — 2027!',
    title_en: 'Wishing You a Peaceful & Prosperous New Year 2027!',
    title_ta: 'அனைவருக்கும் அமைதியும் வளமும் நிறைந்த இனிய புத்தாண்டு 2027!',
    subtitle_si:
      'අරණායක බල ප්‍රදේශයේ සියලුම පුරවැසියන්ට සෞභාග්‍යමත්, සුරක්ෂිත හා සංවර්ධිත නව වසරකට අරණායක ප්‍රාදේශීය සභාවේ උණුසුම් සුබ පැතුම්!',
    subtitle_en:
      'Warm New Year 2027 wishes from the Chairperson, Secretary, and Staff of Aranayake Pradeshiya Sabha to all citizens across our 118.84 km² division.',
    subtitle_ta:
      'அரநாயக்க பிரதேச சபையின் தலைவர், செயலாளர் மற்றும் பணியாளர்களின் மனமார்ந்த 2027 புத்தாண்டு நல்வாழ்த்துக்கள்!',
    image_url: '/assets/images/banner-new-year-2027.jpg',
    cta_label_si: 'නවතම ප්‍රවෘත්ති බලන්න',
    cta_label_en: 'View Council News',
    cta_label_ta: 'செய்திகளைக் காண்க',
    cta_url: '/news',
    frequency: 'session',
    priority: 2,
    starts_at: null,
    ends_at: null,
    is_active: true,
  },
  {
    id: 3,
    display_mode: 'ribbon',
    badge_si: 'විශේෂ නිවේදනය',
    badge_en: 'Public Notice',
    badge_ta: 'முக்கிய அறிவிப்பு',
    title_si:
      'වාර්ෂික වරිපනම් බදු 10% වට්ටම දැන් ක්‍රියාත්මකයි — කාර්යාලයට නොපැමිණ 24×7 මාර්ගගතව ගෙවන්න.',
    title_en:
      '10% Annual Assessment Tax Discount Now Active — Settle your property rates securely 24×7 online.',
    title_ta:
      'வருடாந்த மதிப்பீட்டு வரி 10% தள்ளுபடி நடைமுறையில் உள்ளது — 24×7 இணையவழியில் செலுத்துங்கள்.',
    subtitle_si: '',
    subtitle_en: '',
    subtitle_ta: '',
    image_url: null,
    cta_label_si: 'මාර්ගගත ගෙවීම්',
    cta_label_en: 'Pay Online',
    cta_label_ta: 'கட்டணம் செலுத்துக',
    cta_url: '/pay-online',
    frequency: 'session',
    priority: 1,
    starts_at: null,
    ends_at: null,
    is_active: true,
  },
];
