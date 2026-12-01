import type { LocalizedText } from '../types';

export interface Achievement {
  year: string;
  award: LocalizedText;
  level: 'provincial' | 'national';
}

export interface StaffCadre {
  role: LocalizedText;
  count: number;
}

export const governanceData = {
  history: {
    si: [
      '1987.12.31 වන දින දක්වා ක්‍රියාත්මක වූ කෑගල්ල දිස්ත්‍රික් සංවර්ධන සභාවේ අරණායක උප කාර්යාලයත්, වාකිරිගල උප කාර්යාලයත් ඒකාබද්ධ කරමින් වර්ග කිලෝමීටර් 118.84 කින් යුක්ත අරණායක ප්‍රාදේශීය සභාව 1987 අංක 15 දරන ප්‍රාදේශීය සභා පනතින් 1988.01.01 දින සිට ක්‍රියාත්මක වන සේ සංස්ථාපනය කරන ලදී.',
      '1988 සිට 1991 මැයි දක්වා විශේෂ කොමසාරිස්වරයෙකු යටතේ පාලනය වූ අතර 1991 මැයි මාසයේ පැවැති ප්‍රථම ප්‍රාදේශීය සභා මැතිවරණයෙන් ඩබ්.ඇම්. අබේබණ්ඩා මැතිතුමා ප්‍රථම ගරු සභාපතිවරයා ලෙස තේරී පත්විය.',
      'එතැන් සිට දශක තුනකට අධික කාලයක් පුරා අරණායක ජනතාවගේ යටිතල පහසුකම්, මහජන සෞඛ්‍ය, පරිසර සංරක්ෂණය සහ ප්‍රජා සංවර්ධන කටයුතු වෙනුවෙන් කැපවී කටයුතු කරමින් පළාත් හා ජාතික මට්ටමේ විශිෂ්ටතා සම්මාන රැසක් දිනා ගැනීමට සභාව සමත්ව ඇත.',
    ],
    en: [
      'Established on January 1, 1988 under the Pradeshiya Sabha Act No. 15 of 1987, Aranayake Pradeshiya Sabha was formed by uniting the Aranayake and Wakirigala sub-offices of the former Kegalle District Development Council, covering 118.84 sq. km.',
      'Administered by a Special Commissioner until May 1991, its first elected council took office following the May 1991 local government election under inaugural Chairman Mr. W. M. Abeybanda.',
      'For over three decades, the Council has championed rural infrastructure, public health, environmental protection, and transparent local governance, earning multiple Sabaragamuwa Provincial 1st-place honors and National Productivity commendations.',
    ],
    ta: [
      '1987 ஆம் ஆண்டின் 15 ஆம் இலக்க பிரதேச சபைச் சட்டத்தின் கீழ் 1988 ஜனவரி 01 அன்று அரநாயக்க மற்றும் வாக்கிரிகல உப அலுவலகங்களை இணைத்து 118.84 சதுர கிலோமீற்றர் பரப்பளவில் அரநாயக்க பிரதேச சபை நிறுவப்பட்டது.',
      '1991 மே மாதம் நடைபெற்ற முதல் உள்ளூராட்சித் தேர்தலில் திரு. டபிள்யூ.எம். அபேபண்டா முதல் தவிசாளராகத் தெரிவு செய்யப்பட்டார்.',
      'மூன்று தசாப்தங்களுக்கும் மேலாக மக்களுக்கான உட்கட்டமைப்பு, சுகாதாரம் மற்றும் வெளிப்படையான நிருவாகத்தை வழங்கி மாகாண மற்றும் தேசிய மட்ட விருதுகளைப் பெற்றுள்ளது.',
    ],
  },

  leaders: [
    {
      id: 'secretary',
      featured: true,
      role: {
        si: 'ප්‍රාදේශීය සභා ලේකම් (නිසි බලධාරී)',
        en: 'Secretary — Chief Executive Officer',
        ta: 'பிரதேச சபை செயலாளர் (நிருவாகத் தலைவர்)',
      },
      name: {
        si: 'P.G.U. ජයවික්‍රම මහතා',
        en: 'Mr. P. G. U. Jayawickrama',
        ta: 'திரு. P. G. U. ஜயவிக்ரம',
      },
      appointed: {
        si: '2024.02.27 සිට සේවයේ නියුතුයි',
        en: 'Serving since 27 Feb 2024',
        ta: '2024.02.27 முதல் சேவையில்',
      },
      note: {
        si: 'P.G.U. ජයවික්‍රම මහතා 2024.02.27 දින සිට අරණායක ප්‍රාදේශීය සභාවේ ලේකම් වශයෙන් බල ප්‍රදේශයේ ජනතාව වෙනුවෙන් සේවය කරයි. ඔහු SLIDA ආයතනයේ විශේෂ ගිණුම් පුහුණුව හදාරා ඇති අතර පළාත් පාලන නීතිය පිළිබඳ ඩිප්ලෝමා පාඨමාලාව සම්පූර්ණ කළ පළපුරුදු රාජ්‍ය නිලධාරියෙකි.',
        en: 'Serving the citizens of Aranayake as Secretary since February 27, 2024. Trained in Special Public Accounting at SLIDA and holding a Diploma in Local Government Law, he leads administration, financial accountability, and sustainable public service delivery.',
        ta: '2024 பெப்ரவரி 27 முதல் அரநாயக்க பிரதேச சபை செயலாளராகப் பணியாற்றுகிறார். SLIDA விசேட கணக்கியல் பயிற்சி மற்றும் உள்ளூராட்சி சட்ட டிப்ளோமா பெற்ற அனுபவமிக்க நிருவாக அதிகாரி.',
      },
      credentials: [
        { si: 'SLIDA විශේෂ ගිණුම් පුහුණුව', en: 'SLIDA Special Accounting', ta: 'SLIDA விசேட கணக்கியல்' },
        { si: 'පළාත් පාලන නීති ඩිප්ලෝමා', en: 'Diploma in Local Govt Law', ta: 'உள்ளூராட்சி சட்ட டிப்ளோமா' },
        { si: 'RTI නම් කළ නිලධාරී', en: 'Designated RTI Officer', ta: 'நியமிக்கப்பட்ட RTI அதிகாரி' },
      ],
      phone: '035 2258075',
      email: 'aranayakeps@gmail.com',
      image: '/assets/images/leader-secretary.jpg',
    },
    {
      id: 'chairperson',
      featured: false,
      role: {
        si: 'ප්‍රාදේශීය සභා සභාපති',
        en: 'Honorable Chairperson',
        ta: 'பிரதேச சபை தவிசாளர்',
      },
      name: {
        si: 'නම් කර නොමැත (තාවකාලිකව පුරප්පාඩුයි)',
        en: 'Vacant Pending Local Election',
        ta: 'தற்காலிகமாக வெற்றிடமாக உள்ளது',
      },
      appointed: {
        si: 'පළාත් පාලන මැතිවරණය තෙක්',
        en: 'Until Next Local Election',
        ta: 'உள்ளூராட்சித் தேர்தல் வரை',
      },
      note: {
        si: 'පළාත් පාලන මැතිවරණය පවත්වා මහජන නියෝජිතයින් හා දූරධාරීන් පත්වන තුරු මෙම තනතුර තාවකාලිකව පුරප්පාඩු වී ඇති අතර, සභාවේ සියලු පරිපාලන හා සේවා කටයුතු නිසි බලධාරී ලේකම්වරයාගේ අධීක්ෂණය යටතේ අඛණ්ඩව ක්‍රියාත්මක වේ.',
        en: 'Temporarily vacant until local government elections are held and elected office bearers assume duties. All council operations and citizen services continue uninterrupted under the Secretary.',
        ta: 'உள்ளூராட்சித் தேர்தல் நடைபெற்று புதிய தவிசாளர் நியமிக்கப்படும் வரை இப்பதவி தற்காலிகமாக வெற்றிடமாக உள்ளது. சபையின் அனைத்து சேவைகளும் செயலாளரின் கீழ் தொடர்ச்சியாக இயங்குகின்றன.',
      },
      credentials: [
        { si: '1987 අංක 15 පනත යටතේ', en: 'Under Act No. 15 of 1987', ta: '1987 இல. 15 சட்டத்தின் கீழ்' },
        { si: 'අඛණ්ඩ පුරවැසි සේවාව', en: 'Uninterrupted Services', ta: 'தொடர்ச்சியான சேவை' },
      ],
      phone: '035 2258075',
      email: 'aranayakeps@gmail.com',
      image: '/assets/images/leader-chairman.jpg',
    },
  ],

  achievements: [
    {
      year: '2022',
      level: 'provincial',
      award: {
        si: 'සබරගමුව පළාත් කාර්ය සාධන තරගය — හොඳම තොග ගබඩාව (ප්‍රථම ස්ථානය)',
        en: 'Sabaragamuwa Provincial Performance Competition — Best Stores Management (1st Place)',
        ta: 'சபரகமுவ மாகாண செயல்திறன் போட்டி — சிறந்த களஞ்சியசாலை (முதலிடம்)',
      },
    },
    {
      year: '2022',
      level: 'provincial',
      award: {
        si: 'සබරගමුව පළාත් කාර්ය සාධන තරගය — හොඳම ලේඛනාගාරය (ප්‍රථම ස්ථානය)',
        en: 'Sabaragamuwa Provincial Performance Competition — Best Archives & Records (1st Place)',
        ta: 'சபரகமுவ மாகாண செயல்திறன் போட்டி — சிறந்த ஆவணக் காப்பகம் (முதலிடம்)',
      },
    },
    {
      year: '2018',
      level: 'provincial',
      award: {
        si: 'සබරගමුව පළාත් කාර්ය සාධන තරගය — හොඳම ලේඛනාගාරය (ප්‍රථම ස්ථානය)',
        en: 'Sabaragamuwa Provincial Performance Competition — Best Archives (1st Place)',
        ta: 'சபரகமுவ மாகாண செயல்திறன் போட்டி — சிறந்த ஆவணக் காப்பகம் (முதலிடம்)',
      },
    },
    {
      year: '2018',
      level: 'national',
      award: {
        si: 'ජාතික ඵලදායිතා සම්මාන ප්‍රදානය — රාජ්‍ය අංශ පළාත් පාලන කාණ්ඩයෙන් විශේෂ ප්‍රශංසා සහතිකය',
        en: 'National Productivity Awards — Special Commendation (Public Local Government Sector)',
        ta: 'தேசிய உற்பத்தித்திறன் விருது — உள்ளூராட்சித் துறை சிறப்புப் பாராட்டுச் சான்றிதழ்',
      },
    },
    {
      year: '2017',
      level: 'provincial',
      award: {
        si: 'සබරගමුව පළාත් කාර්ය සාධන තරගය — හොඳම තොග ගබඩාව (ප්‍රථම ස්ථානය)',
        en: 'Sabaragamuwa Provincial Performance Competition — Best Stores (1st Place)',
        ta: 'சபரகமுவ மாகாண செயல்திறன் போட்டி — சிறந்த களஞ்சியசாலை (முதலிடம்)',
      },
    },
    {
      year: '2014',
      level: 'national',
      award: {
        si: 'ජාතික ඵලදායිතා සම්මාන ප්‍රදානය — විශේෂ ප්‍රශංසා ගෞරව සම්මානය සහ සබරගමුව ඵලදායිතා සම්මානය',
        en: 'National Productivity Awards — Honor of Special Commendation & Sabaragamuwa Productivity Award',
        ta: 'தேசிய உற்பத்தித்திறன் விருது — சிறப்புப் பாராட்டு மற்றும் சபரகமுவ உற்பத்தித்திறன் விருது',
      },
    },
  ] satisfies Achievement[],

  staffCadre: [
    { role: { si: 'සංවර්ධන නිලධාරී', en: 'Development Officers', ta: 'அபிவிருத்தி உத்தியோகத்தர்கள்' }, count: 26 },
    { role: { si: 'වැඩ / ක්ෂේත්‍ර කම්කරු', en: 'Works / Field Workers', ta: 'களப் பணியாளர்கள்' }, count: 16 },
    { role: { si: 'සෞඛ්‍ය කම්කරු', en: 'Health & Sanitation Workers', ta: 'சுகாதாரப் பணியாளர்கள்' }, count: 10 },
    { role: { si: 'කළමනාකරණ සේවා නිලධාරී (අධි ශ්‍රේණිය ඇතුළුව)', en: 'Management Service Officers (incl. Supra Grade)', ta: 'முகாமைத்துவ சேவை உத்தியோகத்தர்கள்' }, count: 9 },
    { role: { si: 'රියදුරු සහ මුරකරු', en: 'Drivers & Security Watchers', ta: 'சாரதிகள் மற்றும் காவலாளர்கள்' }, count: 8 },
    { role: { si: 'කාර්යාල කාර්ය සහයක සහ පුස්තකාල සහයක', en: 'Office & Library Assistants', ta: 'அலுவலக மற்றும் நூலக உதவியாளர்கள்' }, count: 5 },
    { role: { si: 'ආදාහනාගාර ක්‍රියාකරු සහ සහයක', en: 'Crematorium Operators & Assistants', ta: 'தகனசாலை இயக்குநர்கள் & உதவியாளர்கள்' }, count: 3 },
    { role: { si: 'ආයුර්වේද වෛද්‍ය නිලධාරී සහ ඖෂධ සංයෝජක', en: 'Ayurvedic Medical Officer & Dispensers', ta: 'ஆயுர்வேத வைத்தியர் & மருந்தாளர்கள்' }, count: 3 },
    { role: { si: 'කාර්මික, ආදායම් පරීක්ෂක, වැඩ පරිපාලක සහ විදුලි කාර්මික', en: 'Technical, Revenue Inspector, Works & Electrical Officers', ta: 'தொழில்நுட்ப, வருமான, மின்சார உத்தியோகத்தர்கள்' }, count: 4 },
    { role: { si: 'පෙර පාසල් පාලිකා', en: 'Pre-school Teacher', ta: 'முன்பள்ளி ஆசிரியை' }, count: 1 },
  ] satisfies StaffCadre[],

  rtiOfficers: {
    informationOfficer: {
      name: {
        si: 'C.M.I.S. චන්ද්‍රසේකර',
        en: 'C. M. I. S. Chandrasekara',
        ta: 'C. M. I. S. சந்திரசேகர',
      },
      designation: {
        si: 'තොරතුරු නිලධාරී — ප්‍රධාන කළමනාකරණ සේවා නිලධාරී',
        en: 'Information Officer — Chief Management Service Officer',
        ta: 'தகவல் அதிகாரி — பிரதம முகாமைத்துவ சேவை உத்தியோகத்தர்',
      },
      phone: '035-2258075',
      fax: '035-2258075',
      email: 'aranayakeps@gmail.com',
    },
    designatedOfficer: {
      name: {
        si: 'P.P.U. ජයවික්‍රම',
        en: 'P. P. U. Jayawickrama',
        ta: 'P. P. U. ஜயவிக்ரம',
      },
      designation: {
        si: 'නම් කළ නිලධාරී — ලේකම්, අරණායක ප්‍රාදේශීය සභාව',
        en: 'Designated Officer (Appeals) — Secretary, Aranayake Pradeshiya Sabha',
        ta: 'நியமிக்கப்பட்ட அதிகாரி — செயலாளர், அரநாயக்க பிரதேச சபை',
      },
      phone: '035-2258075',
      fax: '035-2258075',
      email: 'aranayakeps@gmail.com',
    },
    commission: {
      name: {
        si: 'තොරතුරු දැනගැනීමේ අයිතිය පිළිබඳ කොමිෂන් සභාව',
        en: 'Right to Information Commission of Sri Lanka',
        ta: 'இலங்கை தகவல் அறியும் உரிமை ஆணைக்குழு',
      },
      address: {
        si: 'කාමර අංක 203/204, දෙවන පරිශ්‍රය, බණ්ඩාරනායක අනුස්මරණ ජාත්‍යන්තර සම්මන්ත්‍රණ ශාලාව (BMICH), බෞද්ධාලෝක මාවත, කොළඹ 07.',
        en: 'Rooms 203 & 204, Block 2, BMICH, Bauddhaloka Mawatha, Colombo 07.',
        ta: 'அறை எண் 203/204, BMICH, பௌத்தாலோக மாவத்தை, கொழும்பு 07.',
      },
      phone: '011 2691625 / 011 2691265',
      email: 'rticommission16@gmail.com',
    },
  },
};
