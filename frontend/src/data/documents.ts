import type { OfficialDocument } from '../types';

export const officialDocuments: OfficialDocument[] = [
  // Official Application Forms (verified migrated PDFs)
  {
    id: 'doc-rti-01',
    category: 'rti',
    title: {
      si: 'තොරතුරු ලබා ගැනීමේ අයදුම්පත (RTI 01)',
      en: 'Right to Information Application Form (RTI 01)',
      ta: 'தகவல் அறியும் விண்ணப்பப் படிவம் (RTI 01)',
    },
    description: {
      si: '2016 අංක 12 දරන තොරතුරු දැනගැනීමේ අයිතිය පිළිබඳ පනත යටතේ තොරතුරු ඉල්ලීමේ නිල අයදුම්පත.',
      en: 'Official request form under the Right to Information Act No. 12 of 2016.',
      ta: '2016 ஆம் ஆண்டின் 12 ஆம் இலக்க தகவல் அறியும் உரிமைச் சட்டத்தின் கீழான விண்ணப்பம்.',
    },
    fileUrl: '/assets/documents/rti-01-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-trade-license',
    category: 'application',
    title: {
      si: 'වාර්ෂික වෙළඳ බලපත්‍ර අයදුම්පත',
      en: 'Annual Trade License Application Form',
      ta: 'வருடாந்த வர்த்தக அனுமதிப்பத்திர விண்ணப்பம்',
    },
    description: {
      si: 'අරණායක බල ප්‍රදේශයේ වෙළඳ ව්‍යාපාර සඳහා වාර්ෂික බලපත්‍රය ඉල්ලුම් කිරීමේ පෝරමය.',
      en: 'Application form for obtaining or renewing an annual commercial trade license.',
      ta: 'வணிக நிலையங்களுக்கான வருடாந்த வர்த்தக அனுமதி விண்ணப்பப் படிவம்.',
    },
    fileUrl: '/assets/documents/trade-license-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-building-research',
    category: 'application',
    title: {
      si: 'ගොඩනැගිලි පර්යේෂණ අයදුම්පත',
      en: 'Building Research (NBRO) Clearance Application',
      ta: 'கட்டிட ஆராய்ச்சி (NBRO) அனுமதி விண்ணப்பம்',
    },
    description: {
      si: 'ගොඩනැගිලි ඉදිකිරීමට පෙර භූ ස්ථායීතා පර්යේෂණ වාර්තාව ඉල්ලුම් කිරීමේ අයදුම්පත.',
      en: 'Application form for geotechnical/NBRO clearance prior to building construction.',
      ta: 'கட்டிட நிர்மாணத்திற்கு முன்னரான NBRO ஆய்வு விண்ணப்பம்.',
    },
    fileUrl: '/assets/documents/building-research-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-environment',
    category: 'application',
    title: {
      si: 'පරිසර සංරක්ෂණ බලපත්‍ර (EPL) අයදුම්පත',
      en: 'Environmental Protection License Application',
      ta: 'சுற்றுச்சூழல் பாதுகாப்பு அனுமதி விண்ணப்பம்',
    },
    description: {
      si: 'කර්මාන්ත හා ව්‍යාපාර සඳහා පරිසර ආරක්ෂණ බලපත්‍රය ලබා ගැනීමේ අයදුම්පත.',
      en: 'Application for delegated Environmental Protection Licenses for industries.',
      ta: 'கைத்தொழில்களுக்கான சுற்றுச்சூழல் பாதுகாப்பு அனுமதி விண்ணப்பம்.',
    },
    fileUrl: '/assets/documents/environment-protection-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-road-dev',
    category: 'application',
    title: {
      si: 'මාර්ග සංවර්ධන ඉල්ලීම් අයදුම්පත',
      en: 'Road Development & Infrastructure Request Form',
      ta: 'வீதி அபிவிருத்தி கோரிக்கை விண்ணப்பம்',
    },
    description: {
      si: 'ප්‍රාදේශීය සභා මාර්ග සංවර්ධනය සහ ප්‍රතිසංස්කරණ ඉල්ලීම් සඳහා වන අයදුම්පත.',
      en: 'Form for submitting community road upgrade and maintenance requests.',
      ta: 'சபை வீதிகளை மேம்படுத்துவதற்கான கோரிக்கை விண்ணப்பம்.',
    },
    fileUrl: '/assets/documents/road-development-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-water-pipe',
    category: 'application',
    title: {
      si: 'ජල නළ සම්බන්ධතා අවසර අයදුම්පත',
      en: 'Water Pipeline Road-Crossing Application',
      ta: 'நீர் குழாய் இணைப்பு அனுமதி விண்ணப்பம்',
    },
    description: {
      si: 'ජල නළ එළීම සඳහා මාර්ග අවසරය ලබා ගැනීමේ අයදුම්පත.',
      en: 'Application to obtain council permission for laying water pipelines along/across roads.',
      ta: 'வீதி வழியாக குடிநீர் குழாய் பதிப்பதற்கான அனுமதி விண்ணப்பம்.',
    },
    fileUrl: '/assets/documents/water-pipeline-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-hazardous-tree',
    category: 'application',
    title: {
      si: 'අනතුරුදායක ගස් ඉවත් කිරීමේ නියෝගයක් ඉල්ලීම',
      en: 'Hazardous Tree Removal Request Form',
      ta: 'அபாயகரமான மரம் அகற்றும் கோரிக்கை விண்ணப்பம்',
    },
    description: {
      si: 'ජීවිතයට හෝ දේපළකට අනතුරුදායක ගස් ඉවත් කිරීමේ නියෝගයක් ඉල්ලා සිටින නිල පෝරමය.',
      en: 'Official request form for council inspection and removal orders for hazardous trees.',
      ta: 'அபாயகரமான மரங்களை அகற்றுவதற்கு சபையின் உத்தரவைக் கோரும் படிவம்.',
    },
    fileUrl: '/assets/documents/hazardous-tree-removal.pdf',
    year: '2024',
  },
  {
    id: 'doc-crematorium',
    category: 'application',
    title: {
      si: 'මෘත දේහ ආදාහනය කිරීමේ අයදුම්පත',
      en: 'Public Crematorium Reservation Form',
      ta: 'தகனசாலை முன்பதிவு விண்ணப்பப் படிவம்',
    },
    description: {
      si: 'අරණායක ප්‍රාදේශීය සභා ආදාහනාගාරය වෙන් කරවා ගැනීමේ අයදුම්පත.',
      en: 'Application form to reserve the Aranayake Pradeshiya Sabha crematorium.',
      ta: 'அரநாயக்க பிரதேச சபை தகனசாலையை முன்பதிவு செய்வதற்கான விண்ணப்பம்.',
    },
    fileUrl: '/assets/documents/crematorium-application.pdf',
    year: '2024',
  },
  {
    id: 'doc-cemetery',
    category: 'application',
    title: {
      si: 'සුසාන භූමි සේවා අයදුම්පත',
      en: 'Public Cemetery Services Application',
      ta: 'பொது மயான சேவை விண்ணப்பம்',
    },
    description: {
      si: 'පොදු සුසාන භූමි භාවිතය සහ නඩත්තු කටයුතු සඳහා වන අයදුම්පත.',
      en: 'Application form for public cemetery services regulated by the council.',
      ta: 'பொது மயான சேவைகளுக்கான விண்ணப்பப் படிவம்.',
    },
    fileUrl: '/assets/documents/cemetery-application.pdf',
    year: '2024',
  },

  // Council Reports & Transparency Index
  {
    id: 'rep-budget-2024',
    category: 'report',
    title: {
      si: 'අයවැය වාර්තාව — 2024',
      en: 'Annual Budget Report — 2024',
      ta: 'வருடாந்த வரவு செலவு அறிக்கை — 2024',
    },
    description: {
      si: 'අරණායක ප්‍රාදේශීය සභාවේ 2024 වර්ෂය සඳහා වූ අනුමත අයවැය වාර්තාව (කාර්යාලයෙන් හා RTI හරහා ලබාගත හැක).',
      en: 'Approved 2024 annual budget report of Aranayake Pradeshiya Sabha (available at office / via RTI).',
      ta: 'அரநாயக்க பிரதேச சபையின் 2024 ஆம் ஆண்டு வரவு செலவு அறிக்கை.',
    },
    year: '2024',
  },
  {
    id: 'rep-final-accounts-2023',
    category: 'report',
    title: {
      si: 'අවසාන ගිණුම් සහ වාර්ෂික වාර්තාව — 2023',
      en: 'Final Accounts & Annual Performance Report — 2023',
      ta: 'இறுதிக் கணக்குகள் மற்றும் வருடாந்த அறிக்கை — 2023',
    },
    description: {
      si: '2023 වර්ෂයේ විගණිත අවසාන ගිණුම්, භාණ්ඩ සමීක්ෂණ සහ වාර්ෂික කාර්ය සාධන වාර්තා.',
      en: 'Audited final financial accounts, board of survey, and annual performance summary for 2023.',
      ta: '2023 ஆம் ஆண்டின் இறுதிக் கணக்குகள் மற்றும் செயல்திறன் அறிக்கை.',
    },
    year: '2023',
  },

  // Legal Acts & Regulations
  {
    id: 'act-ps-1987',
    category: 'act',
    title: {
      si: '1987 අංක 15 දරන ප්‍රාදේශීය සභා පනත',
      en: 'Pradeshiya Sabha Act No. 15 of 1987',
      ta: '1987 ஆம் ஆண்டின் 15 ஆம் இலக்க பிரதேச சபைச் சட்டம்',
    },
    description: {
      si: 'ප්‍රාදේශීය සභා සංස්ථාපනය, බලතල, බදු අයකිරීම් සහ මහජන සේවා නියාමනය කරන මූලික පනත.',
      en: 'Foundational legislation establishing Pradeshiya Sabhas, civic mandates, and fiscal powers.',
      ta: 'பிரதேச சபைகளின் அதிகாரங்கள் மற்றும் கடமைகளை வரையறுக்கும் அடிப்படைச் சட்டம்.',
    },
    year: '1987',
  },
  {
    id: 'act-financial-1988',
    category: 'act',
    title: {
      si: '1988 ප්‍රාදේශීය සභා (මූල්‍ය හා පරිපාලන) රීති',
      en: 'Pradeshiya Sabha Financial & Administrative Rules (1988)',
      ta: '1988 பிரதேச சபை நிதி மற்றும் நிருவாக விதிகள்',
    },
    description: {
      si: 'මහජන මුදල්වල විනිවිදභාවය, වගවීම සහ ප්‍රසම්පාදන කළමනාකරණය සහතික කෙරෙන මූල්‍ය රීති.',
      en: 'Statutory financial regulations governing transparent public expenditure and accountability.',
      ta: 'பொது நிதி வெளிப்படைத்தன்மை மற்றும் பொறுப்புக்கூறலை உறுதிப்படுத்தும் நிதி விதிகள்.',
    },
    year: '1988',
  },
  {
    id: 'act-pc-1987',
    category: 'act',
    title: {
      si: '1987 අංක 42 දරන පළාත් සභා පනත',
      en: 'Provincial Councils Act No. 42 of 1987',
      ta: '1987 ஆம் ஆண்டின் 42 ஆம் இலக்க மாகாண சபைகள் சட்டம்',
    },
    description: {
      si: 'පළාත් පාලන ආයතන අධීක්ෂණය හා පළාත් පරිපාලන රාමුව සඳහා වන පනත.',
      en: 'Provincial administrative governance framework overseeing local authorities.',
      ta: 'உள்ளூராட்சி நிறுவனங்களை மேற்பார்வையிடும் மாகாண சபைகள் சட்டம்.',
    },
    year: '1987',
  },
];
