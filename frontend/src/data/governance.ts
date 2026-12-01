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
      role: {
        si: 'ගරු සභාපති / පාලන ප්‍රධානී',
        en: 'Honorable Chairperson',
        ta: 'கௌரவ தவிசாளர்',
      },
      name: {
        si: 'අරණායක ප්‍රාදේශීය සභාව',
        en: 'Aranayake Pradeshiya Sabha',
        ta: 'அரநாயக்க பிரதேச சபை',
      },
      note: {
        si: 'පළාත් පාලන ආයතනයේ ප්‍රතිපත්තිමය තීරණ සහ ජනතා සේවා කාර්යක්ෂමතාව ඉහළ නැංවීම සඳහා නායකත්වය සපයයි.',
        en: 'Providing institutional leadership for citizen-first policy, sustainable infrastructure, and transparent local governance.',
        ta: 'பொதுமக்கள் நலன் சார்ந்த கொள்கை மற்றும் வெளிப்படையான உள்ளூராட்சி நிருவாகத்திற்கான தலைமைத்துவம்.',
      },
      image: '/assets/images/leader-chairman.jpg',
    },
    {
      role: {
        si: 'ලේකම් (නිසි බලධාරී / නම් කළ නිලධාරී)',
        en: 'Secretary (Chief Executive & Designated RTI Officer)',
        ta: 'செயலாளர் (நிருவாகத் தலைவர் & RTI நியமிக்கப்பட்ட அதிகாரி)',
      },
      name: {
        si: 'P.P.U. ජයවික්‍රම මහත්මිය / මහතා',
        en: 'P. P. U. Jayawickrama',
        ta: 'P. P. U. ஜயவிக்ரம',
      },
      note: {
        si: 'රාජ්‍ය ප්‍රතිපත්තිවලට අනුකූලව සේවා සැපයීම, සම්බන්ධීකරණය සහ ජනතා සහභාගීත්වයෙන් යුත් තිරසාර සංවර්ධන ක්‍රියාවලිය මෙහෙයවයි.',
        en: 'Overseeing daily administration, public service delivery, financial discipline, and citizen participation across all five divisions.',
        ta: 'அனைத்து ஐந்து பிரிவுகளிலும் தினசரி நிருவாகம், நிதி ஒழுக்கம் மற்றும் பொதுச் சேவை வழங்கலை வழிநடத்துகிறார்.',
      },
      image: '/assets/images/leader-secretary.jpg',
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
