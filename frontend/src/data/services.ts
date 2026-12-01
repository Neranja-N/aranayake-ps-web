import type { CitizenService } from '../types';

export const citizenServices: CitizenService[] = [
  {
    id: 'assessment-tax',
    slug: 'assessment-tax',
    divisionSlug: 'revenue',
    title: {
      si: 'වරිපනම් අය කිරීම',
      en: 'Assessment Tax (Rates) Payment',
      ta: 'மதிப்பீட்டு வரி (வரிப்பணம்) செலுத்துதல்',
    },
    summary: {
      si: 'දියුණු කළ ප්‍රදේශවල පිහිටි දේපළ සඳහා ප්‍රාදේශීය සභාව විසින් සපයන සේවාවන් වෙනුවෙන් වාර්ෂිකව හෝ කාර්තු පදනමින් වරිපනම් ගෙවීම.',
      en: 'Annual or quarterly assessment rates for properties in declared developed zones within the Aranayake jurisdiction.',
      ta: 'அபிவிருத்தி செய்யப்பட்ட பகுதிகளில் உள்ள சொத்துக்களுக்கான வருடாந்த அல்லது காலாண்டு மதிப்பீட்டு வரி.',
    },
    legalAuthority: {
      si: '1987 අංක 15 දරන ප්‍රාදේශීය සභා පනතේ 134 වන වගන්තිය',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 — Section 134',
      ta: '1987 ஆம் ஆண்டின் 15 ஆம் இலக்க பிரதேச சபைச் சட்டம் — பிரிவு 134',
    },
    eligibility: {
      si: 'වරිපනම් අය කිරීමට යටත් ප්‍රදේශයක පිහිටි නිශ්චල දේපළක අයිතිකරු හෝ පදිංචිකරු.',
      en: 'Owner or occupant of any immovable property within a declared assessment area.',
      ta: 'மதிப்பீட்டுப் பகுதியில் அமைந்துள்ள அசையாச் சொத்தின் உரிமையாளர் அல்லது குடியிருப்பாளர்.',
    },
    feeSummary: {
      si: 'තක්සේරු නිවේදනයේ දැක්වෙන මුදල (ජනවාරි 31ට පෙර වර්ෂයටම ගෙවන්නේ නම් 10% වට්ටමක්).',
      en: 'As stated on the annual assessment notice (10% discount if full annual rate is paid before Jan 31).',
      ta: 'மதிப்பீட்டு அறிவிப்பில் குறிப்பிடப்பட்ட தொகை (ஜனவரி 31க்கு முன் முழுமையாக செலுத்தினால் 10% தள்ளுபடி).',
    },
    requiredDocs: [
      { si: 'තක්සේරු නිවේදනය හෝ පෙර ගෙවීම් රිසිට්පත', en: 'Assessment notice or previous payment receipt', ta: 'மதிப்பீட்டு அறிவிப்பு அல்லது முந்தைய பற்றுச்சீட்டு' },
      { si: 'දේපළ අංකය (වරිපනම් අංකය)', en: 'Property assessment number', ta: 'சொத்து மதிப்பீட்டு இலக்கம்' },
    ],
    onlinePaySupported: true,
  },
  {
    id: 'trade-license',
    slug: 'trade-license',
    divisionSlug: 'revenue',
    title: {
      si: 'වෙළෙඳ බලපත්‍ර නිකුත් කිරීම',
      en: 'Trade License Issuance & Renewal',
      ta: 'வர்த்தக அனுமதிப்பத்திரம் வழங்குதல்',
    },
    summary: {
      si: 'අරණායක බල ප්‍රදේශය තුළ පවත්වාගෙන යන ව්‍යාපාර සහ වෙළඳසැල් සඳහා වාර්ෂික වෙළඳ බලපත්‍ර නිකුත් කිරීම හා අලුත් කිරීම.',
      en: 'Annual issuance and renewal of official trade licenses for commercial establishments operating in Aranayake.',
      ta: 'அரநாயக்க பிரதேசத்தில் இயங்கும் வர்த்தக நிலையங்களுக்கான வருடாந்த வர்த்தக அனுமதிப்பத்திரம்.',
    },
    legalAuthority: {
      si: '1987 අංක 15 දරන ප්‍රාදේශීය සභා පනතේ 149 වන වගන්තිය',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 — Section 149',
      ta: '1987 ஆம் ஆண்டின் 15 ஆம் இலக்க பிரதேச சபைச் சட்டம் — பிரிவு 149',
    },
    eligibility: {
      si: 'බල ප්‍රදේශය තුළ නියමිත අතුරු ව්‍යවස්ථාවලට අයත් වෙළඳාමක් හෝ ව්‍යාපාරයක් පවත්වාගෙන යන ඕනෑම අයෙක්.',
      en: 'Any business operator conducting regulated commercial activities within the council limits.',
      ta: 'சபை எல்லைக்குள் வர்த்தக நடவடிக்கைகளில் ஈடுபடும் எவரும்.',
    },
    feeSummary: {
      si: 'ව්‍යාපාරික ස්ථානයේ වාර්ෂික වටිනාකම සහ ව්‍යාපාර වර්ගය මත ගැසට් කළ ගාස්තුව.',
      en: 'Gazetted annual fee determined by business category and annual rental valuation.',
      ta: 'வர்த்தக வகை மற்றும் வருடாந்த மதிப்பீட்டின் அடிப்படையில் நிர்ணயிக்கப்பட்ட கட்டணம்.',
    },
    requiredDocs: [
      { si: 'සම්පූර්ණ කළ වෙළඳ බලපත්‍ර අයදුම්පත', en: 'Completed trade license application form', ta: 'பூர்த்தி செய்யப்பட்ட வர்த்தக அனுமதி விண்ணப்பம்' },
      { si: 'ව්‍යාපාර ලියාපදිංචි සහතිකයේ පිටපත', en: 'Copy of Business Registration Certificate', ta: 'வணிகப் பதிவுச் சான்றிதழ் நகல்' },
      { si: 'මහජන සෞඛ්‍ය පරීක්ෂක (PHI) නිර්දේශය (ආහාර ව්‍යාපාර සඳහා)', en: 'PHI recommendation (for food establishments)', ta: 'பொதுச் சுகாதார பரிசோதகர் பரிந்துரை (உணவு வணிகங்களுக்கு)' },
    ],
    downloadUrl: '/assets/documents/trade-license-application.pdf',
  },
  {
    id: 'building-plan',
    slug: 'building-plan',
    divisionSlug: 'development',
    title: {
      si: 'ගොඩනැගිලි සැලසුම් සංවර්ධන බලපත්‍ර නිකුත් කිරීම',
      en: 'Building Plan Approval & Development Permit',
      ta: 'கட்டிடத் திட்ட அனுமதி மற்றும் அபிவிருத்திப் பத்திரம்',
    },
    summary: {
      si: 'බල ප්‍රදේශය තුළ නේවාසික හෝ වාණිජ ගොඩනැගිලි ඉදිකිරීමට පෙර සැලසුම් අනුමත කිරීම සහ ඉදිකිරීම් බලපත්‍ර නිකුත් කිරීම.',
      en: 'Technical review and approval of residential and commercial building plans prior to construction.',
      ta: 'குடியிருப்பு மற்றும் வணிக கட்டிடங்கள் அமைப்பதற்கு முன்னர் திட்ட அனுமதி வழங்குதல்.',
    },
    legalAuthority: {
      si: 'නිවාස හා නගර සංවර්ධන ආඥාපනත (268 අධිකාරය) / 1978 අංක 41 නාගරික සංවර්ධන අධිකාරිය පනත',
      en: 'Housing & Town Improvement Ordinance (Cap. 268) & UDA Act No. 41 of 1978',
      ta: 'வீடமைப்பு மற்றும் நகர அபிவிருத்தி கட்டளைச்சட்டம் & UDA சட்டம் 1978',
    },
    eligibility: {
      si: 'නීත්‍යානුකූල ඉඩම් අයිතිය සහිත අරණායක බල ප්‍රදේශයේ ඉදිකිරීම් කරන ඕනෑම පුද්ගලයෙක්.',
      en: 'Legal landowner proposing construction or structural alteration within Aranayake.',
      ta: 'அரநாயக்க பிரதேசத்தில் சட்டபூர்வ காணி உரிமையுடைய கட்டுமானதாரர்கள்.',
    },
    feeSummary: {
      si: 'වර්ග අඩි ප්‍රමාණය සහ ඉදිකිරීම් වර්ගය අනුව අනුමත ගාස්තු පරිමාණය (වලංගු කාලය වසර 01).',
      en: 'Calculated by floor area and construction type (permit valid for 1 year, extendable up to 3 years).',
      ta: 'கட்டிடப் பரப்பளவு மற்றும் வகையின் அடிப்படையில் கட்டணம் (1 வருடம் செல்லுபடியாகும்).',
    },
    requiredDocs: [
      { si: 'අයදුම්පත සහ සුදුසුකම් ලත් අයෙකු සැකසූ ගොඩනැගිලි සැලැස්මේ පිටපත් 03', en: 'Application & 3 copies of certified building plan', ta: 'விண்ணப்பம் மற்றும் சான்றளிக்கப்பட்ட கட்டிடத் திட்டத்தின் 3 பிரதிகள்' },
      { si: 'අනුමත මිනින්දෝරු පිඹුර සහ ඔප්පු පිටපත', en: 'Approved survey plan and copy of land deed', ta: 'அங்கீகரிக்கப்பட்ட அளவைத் திட்டம் மற்றும் காணி உறுதியின் நகல்' },
      { si: 'NBRO ගොඩනැගිලි පර්යේෂණ නිර්දේශය (අවශ්‍ය ප්‍රදේශ සඳහා)', en: 'NBRO clearance certificate (where applicable)', ta: 'NBRO கட்டிட ஆராய்ச்சி பரிந்துரை (தேவையான பகுதிகளுக்கு)' },
    ],
    downloadUrl: '/assets/documents/building-research-application.pdf',
  },
  {
    id: 'street-line',
    slug: 'street-line',
    divisionSlug: 'development',
    title: {
      si: 'වීථි රේඛා – ගොඩනැගිලි සීමා සහතිකය නිකුත් කිරීම',
      en: 'Street Line & Building Limit Certificate',
      ta: 'வீதிக் கோடு & கட்டிட எல்லைச் சான்றிතழ்',
    },
    summary: {
      si: 'ඉඩම් අලෙවිය, බැංකු ණය සහ ඉදිකිරීම් කටයුතු සඳහා මාර්ග මධ්‍ය රේඛාවේ සිට අඩි 25 (මීටර් 7.62) ගොඩනැගිලි සීමා සහතිකය නිකුත් කිරීම.',
      en: 'Official confirmation of road reservation and 25-foot (7.62m) building limits required for bank loans, deeds, and development.',
      ta: 'வங்கிக் கடன்கள் மற்றும் கட்டுமானங்களுக்கான 25 அடி (7.62 மீ) கட்டிட எல்லை உறுதிச் சான்றிதழ்.',
    },
    legalAuthority: {
      si: 'නිවාස හා නගර සංවර්ධන ආඥාපනත සහ 1978 අංක 41 UDA පනත',
      en: 'Housing & Town Improvement Ordinance & UDA Regulations',
      ta: 'வீடமைப்பு மற்றும் நகர அபிவிருத்தி கட்டளைச்சட்டம்',
    },
    eligibility: {
      si: 'ඉඩමේ හිමිකරු හෝ බලයලත් නියෝජිතයා.',
      en: 'Landowner or legally authorized representative.',
      ta: 'காணி உரிமையாளர் அல்லது சட்டபூர்வ பிரதிநிதி.',
    },
    feeSummary: {
      si: 'සභාව විසින් නියම කරන ලද පරීක්ෂණ සහ සහතික නිකුත් කිරීමේ ගාස්තුව.',
      en: 'Prescribed council inspection and certificate issuance fee.',
      ta: 'சபையால் நிர்ணயிக்கப்பட்ட ஆய்வு மற்றும் சான்றிதழ் கட்டணம்.',
    },
    requiredDocs: [
      { si: 'සම්පූර්ණ කළ අයදුම්පත', en: 'Completed application form', ta: 'பூர்த்தி செய்யப்பட்ட விண்ணப்பம்' },
      { si: 'මිනින්දෝරු පිඹුරේ පිටපත හා ඉඩම් ඔප්පුව', en: 'Copy of survey plan and deed', ta: 'அளவைத் திட்டம் மற்றும் காணி உறுதி நகல்' },
    ],
  },
  {
    id: 'environment-license',
    slug: 'environment-license',
    divisionSlug: 'public-utilities',
    title: {
      si: 'පරිසර ආරක්ෂණ බලපත්‍ර (EPL) නිකුත් කිරීම',
      en: 'Environmental Protection License (EPL)',
      ta: 'சுற்றுச்சூழல் பாதுகாப்பு அனுமதிப்பத்திரம் (EPL)',
    },
    summary: {
      si: 'මධ්‍යම පරිසර අධිකාරිය විසින් පළාත් පාලන ආයතන වෙත පවරා ඇති කර්මාන්ත සඳහා පරිසර ආරක්ෂණ බලපත්‍ර නිකුත් කිරීම.',
      en: 'Issuance and renewal of Environmental Protection Licenses for delegated low-impact industries under CEA authority.',
      ta: 'மத்திய சுற்றாடல் அதிகாரசபையால் ஒப்படைக்கப்பட்ட கைத்தொழில்களுக்கான சுற்றுச்சூழல் அனுமதிப்பத்திரம்.',
    },
    legalAuthority: {
      si: '1980 අංක 47 දරන ජාතික පාරිසරික පනතේ 26 වන වගන්තිය',
      en: 'National Environmental Act No. 47 of 1980 — Section 26',
      ta: '1980 ஆம் ஆண்டின் 47 ஆம் இலக்க தேசிய சுற்றாடல் சட்டம் — பிரிவு 26',
    },
    eligibility: {
      si: 'ගැසට් කළ ඇමුණුමට අයත් කර්මාන්තයක් ආරම්භ කරන හෝ පවත්වාගෙන යන අයෙක්.',
      en: 'Operator of a delegated prescribed industry within Aranayake Pradeshiya Sabha.',
      ta: 'நிர்ணயிக்கப்பட்ட கைத்தொழிலை நடத்தும் அல்லது ஆரம்பிக்கும் நபர்.',
    },
    feeSummary: {
      si: 'අයදුම්පත් ගාස්තුව රු. 200 | පරීක්ෂණ ගාස්තුව රු. 3,000 – 10,000 (ආයෝජනය මත) | බලපත්‍ර ගාස්තුව රු. 3,000.',
      en: 'Application Rs. 200 | Inspection Rs. 3,000–10,000 (by capital) | License fee Rs. 3,000.',
      ta: 'விண்ணப்பம் ரூ. 200 | ஆய்வு ரூ. 3,000–10,000 | அனுமதி கட்டணம் ரூ. 3,000.',
    },
    requiredDocs: [
      { si: 'පරිසර ආරක්ෂණ බලපත්‍ර අයදුම්පත', en: 'EPL Application Form', ta: 'EPL விண்ணப்பப் படிவம்' },
      { si: 'ව්‍යාපාර ලියාපදිංචි සහතිකයේ සහතික කළ පිටපත', en: 'Certified copy of Business Registration', ta: 'வணிகப் பதிவுச் சான்றிதழ் நகல்' },
      { si: 'කර්මාන්ත ශාලාවට යන මාර්ග සටහන සහ ගොඩනැගිලි සැලැස්ම', en: 'Route sketch and approved site plan', ta: 'வழி வரைபடம் மற்றும் கட்டிடத் திட்டம்' },
    ],
    downloadUrl: '/assets/documents/environment-protection-application.pdf',
  },
  {
    id: 'hazardous-tree',
    slug: 'hazardous-tree',
    divisionSlug: 'public-utilities',
    title: {
      si: 'අනතුරුදායක ගස් ඉවත් කිරීමේ නියෝගය',
      en: 'Hazardous Tree Removal Order',
      ta: 'அபாயகரமான மரங்களை அகற்றுவதற்கான உத்தரவு',
    },
    summary: {
      si: 'යම් ගසකින් ජීවිතයට හෝ දේපළකට අනතුරක් සිදුවිය හැකි අවස්ථාවක එම පීඩාව ඉවත් කිරීමට නීත්‍යානුකූල පරීක්ෂණ හා නියෝග නිකුත් කිරීම.',
      en: 'Field inspection and lawful order issuance when a neighboring tree poses a verified danger to life or property.',
      ta: 'உயிர் அல்லது சொத்துக்களுக்கு ஆபத்தை விளைவிக்கும் மரங்களை ஆய்வு செய்து அகற்றும் உத்தரவு.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනතේ 107 වගන්තිය සහ 1956 අංක 9 ගස් කපා හෙළීම පාලනය කිරීමේ පනත',
      en: 'Pradeshiya Sabha Act Sec. 107 & Felling of Trees (Control) Act No. 9 of 1956',
      ta: 'பிரதேச சபைச் சட்டம் பிரிவு 107 & மரங்கள் வெட்டுதல் கட்டுப்பாட்டுச் சட்டம் 1956',
    },
    eligibility: {
      si: 'බාහිර ඉඩමක ඇති ගසකින් දේපළට හෝ ජීවිතයට තර්ජනයක් ඇති බල ප්‍රදේශයේ පදිංචිකරුවෙක්.',
      en: 'Resident facing a verified hazard from a tree situated on an adjacent property.',
      ta: 'அருகிலுள்ள காணியின் மரத்தால் ஆபத்தை எதிர்நோக்கும் குடியிருப்பாளர்.',
    },
    feeSummary: {
      si: 'පරීක්ෂණ හා පරිපාලන ගාස්තුව සභාවේ ගාස්තු ලේඛනය අනුව.',
      en: 'Standard inspection processing fee as determined by the council.',
      ta: 'சபையின் நிர்ணயிக்கப்பட்ட கள ஆய்வு கட்டணம்.',
    },
    requiredDocs: [
      { si: 'සම්පූර්ණ කළ අනතුරුදායක ගස් ඉවත් කිරීමේ ඉල්ලුම්පත', en: 'Completed Hazardous Tree Removal Application', ta: 'பூர்த்தி செய்யப்பட்ட அபாயகரமான மரம் அகற்றும் விண்ணப்பம்' },
      { si: 'ග්‍රාම නිලධාරී වාර්තාව සහ අදාළ ස්ථානයේ දළ සටහන', en: 'Grama Niladhari report and site sketch', ta: 'கிராம சேவகர் அறிக்கை மற்றும் இட வரைபடம்' },
    ],
    downloadUrl: '/assets/documents/hazardous-tree-removal.pdf',
  },
  {
    id: 'crematorium',
    slug: 'crematorium',
    divisionSlug: 'public-utilities',
    title: {
      si: 'ආදාහනාගාර වෙන් කරවා ගැනීම',
      en: 'Public Crematorium Booking',
      ta: 'பொது மயானம் / தகனசாலை முன்பதிவு',
    },
    summary: {
      si: 'අරණායක ප්‍රාදේශීය සභාව මගින් පාලනය වන ආදාහනාගාර පහසුකම් විධිමත්ව හා කඩිනමින් වෙන් කරවා ගැනීම.',
      en: 'Fast, respectful booking of council-operated crematorium facilities, including online reservation support.',
      ta: 'பிரதேச சபையால் நிர்வகிக்கப்படும் தகனசாலை வசதிகளை முன்பதிவு செய்தல்.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනත සහ සුසාන භූමි අතුරු ව්‍යවස්ථා',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 & Cemetery By-laws',
      ta: '1987 பிரதேச சபைச் சட்டம் மற்றும் மயான துணை விதிகள்',
    },
    eligibility: {
      si: 'බල ප්‍රදේශයේ පදිංචිකරුවන් සහ විශේෂ ගාස්තු යටතේ පිටස්තර පදිංචිකරුවන්.',
      en: 'Residents of Aranayake and non-residents under applicable tariff rates.',
      ta: 'அரநாயக்க குடியிருப்பாளர்கள் மற்றும் வெளிப் பிரதேசத்தவர்கள்.',
    },
    feeSummary: {
      si: 'බල ප්‍රදේශය තුළ සහ පිටස්තර පදිංචිකරුවන් සඳහා අනුමත සහනදායී ගාස්තුව.',
      en: 'Concessionary resident tariff and standard non-resident tariff.',
      ta: 'குடியிருப்பாளர்களுக்கான சலுகைக் கட்டணம் மற்றும் நிலையான கட்டணம்.',
    },
    requiredDocs: [
      { si: 'මෘත දේහ ආදාහනය කිරීමේ අයදුම්පත', en: 'Crematorium Booking Application', ta: 'தகனசாலை முன்பதிவு விண்ணப்பம்' },
      { si: 'මරණ සහතිකය හෝ මරණ ලියාපදිංචි කිරීමේ ලේඛනය', en: 'Death Certificate or Registrar confirmation', ta: 'இறப்புச் சான்றிதழ்' },
    ],
    downloadUrl: '/assets/documents/crematorium-application.pdf',
    onlinePaySupported: true,
  },
  {
    id: 'septic-removal',
    slug: 'septic-removal',
    divisionSlug: 'public-utilities',
    title: {
      si: 'මල අපද්‍රව්‍ය (ගලි බව්සර්) ඉවත් කිරීමේ සේවාව',
      en: 'Septic Waste Removal (Gully Bowser)',
      ta: 'கழிவுநீர் அகற்றும் (கலி பவுசர்) சேவை',
    },
    summary: {
      si: 'නිවාස සහ ව්‍යාපාරික ස්ථාන සඳහා ප්‍රාදේශීය සභා ගලි බව්සර් රථ සේවාව වෙන් කරවා ගැනීම.',
      en: 'Scheduled municipal gully bowser service for residential and commercial septic tank emptying.',
      ta: 'குடியிருப்புகள் மற்றும் வணிக நிலையங்களுக்கான கழிவுநீர் அகற்றும் பவுசர் சேவை.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනත — මහජන සෞඛ්‍ය හා සනීපාරක්ෂක බලතල',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 — Public Sanitation Powers',
      ta: 'பிரதேச சபைச் சட்டம் 1987 — பொதுச் சுகாதார அதிகாரங்கள்',
    },
    eligibility: {
      si: 'අරණායක බල ප්‍රදේශයේ නිවාස, පාසල්, ආයතන සහ ව්‍යාපාරික ස්ථාන.',
      en: 'Households, schools, institutions, and commercial premises in Aranayake.',
      ta: 'அரநாயக்க பிரதேச வீடுகள், பாடசாலைகள் மற்றும் நிறுவனங்கள்.',
    },
    feeSummary: {
      si: 'දුර ප්‍රමාණය සහ වාර ගණන අනුව අනුමත ප්‍රවාහන හා සේවා ගාස්තුව.',
      en: 'Approved service and mileage charge based on distance and load count.',
      ta: 'தூரம் மற்றும் சுமை எண்ணிக்கையின் அடிப்படையில் அங்கீகரிக்கப்பட்ட கட்டணம்.',
    },
    requiredDocs: [
      { si: 'ගලි බව්සර් සේවා අයදුම්පත සහ ස්ථාන විස්තරය', en: 'Gully bowser service request & address details', ta: 'கலி பவுசர் சேவை விண்ணப்பம் மற்றும் முகவரி' },
    ],
    onlinePaySupported: true,
  },
  {
    id: 'industry-business-tax',
    slug: 'industry-business-tax',
    divisionSlug: 'revenue',
    title: {
      si: 'ව්‍යාපාර හා කර්මාන්ත බදු අය කර ගැනීම',
      en: 'Business & Industry Tax',
      ta: 'வணிகம் மற்றும் கைத்தொழில் வரி',
    },
    summary: {
      si: 'බලපත්‍ර අවශ්‍ය නොවන වෙළඳාම්, වෘත්තීන් සහ කර්මාන්ත සඳහා වාර්ෂික ව්‍යාපාර හා කර්මාන්ත බදු අය කිරීම.',
      en: 'Annual business and industry tax collection for non-licensed commercial trades and professions.',
      ta: 'அனுமதிப்பத்திரம் தேவையற்ற வணிகம் மற்றும் கைத்தொழில்களுக்கான வருடாந்த வரி.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනතේ 147, 150 සහ 152 වගන්ති',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 — Sections 147, 150 & 152',
      ta: 'பிரதேச சபைச் சட்டம் 1987 — பிரிவுகள் 147, 150 & 152',
    },
    eligibility: {
      si: 'බල ප්‍රදේශය තුළ කර්මාන්තයක් හෝ ව්‍යාපාරයක් පවත්වාගෙන යන තැනැත්තන්.',
      en: 'Persons operating an industry, trade, or profession inside council limits.',
      ta: 'சபை எல்லைக்குள் கைத்தொழில் அல்லது வணிகம் நடத்துபவர்கள்.',
    },
    feeSummary: {
      si: 'වාර්ෂික වටිනාකම මත රු. 500 – රු. 1,000 දක්වා (කර්මාන්ත බද්ද) / පිරිවැටුම මත ව්‍යාපාර බද්ද.',
      en: 'Rs. 500 – Rs. 1,000 (Industry Tax by annual valuation) / Turnover-based Business Tax.',
      ta: 'வருடாந்த மதிப்பீட்டின் அடிப்படையில் ரூ. 500 – ரூ. 1,000.',
    },
    requiredDocs: [
      { si: 'ව්‍යාපාර ලියාපදිංචි විස්තර සහ ආදායම් පරීක්ෂක නිවේදනය', en: 'Business registration & Revenue Inspector notice', ta: 'வணிகப் பதிவு மற்றும் வருமான பரிசோதகர் அறிவிப்பு' },
    ],
  },
  {
    id: 'playground-rental',
    slug: 'playground-rental',
    divisionSlug: 'institutional',
    title: {
      si: 'ක්‍රීඩා පිටි සහ පොදු ශාලා කුලියට දීම',
      en: 'Playground & Public Hall Reservations',
      ta: 'விளையாட்டு மைதானம் & பொது மண்டப முன்பதிவு',
    },
    summary: {
      si: 'පාසල් ක්‍රීඩා උත්සව, තරුණ ක්‍රීඩා සමාජ තරගාවලි සහ ප්‍රජා උත්සව සඳහා ක්‍රීඩා පිටි හා නගර ශාලා වෙන් කරවා ගැනීම.',
      en: 'Booking council playgrounds and town halls for school sports meets, tournaments, and community gatherings.',
      ta: 'பாடசாலை விளையாட்டுப் போட்டிகள் மற்றும் சமூக நிகழ்வுகளுக்கான மைதானம் மற்றும் மண்டப முன்பதிவு.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනතේ 17(3) සහ 19(1)(xii) වගන්ති',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 — Sections 17(3) & 19(1)(xii)',
      ta: 'பிரதேச சபைச் சட்டம் 1987 — பிரிவுகள் 17(3) & 19(1)(xii)',
    },
    eligibility: {
      si: 'බල ප්‍රදේශයේ පාසල්, ක්‍රීඩා සංගම්, ප්‍රජා සංවිධාන සහ පිටස්තර අයදුම්කරුවන්.',
      en: 'Schools, sports clubs, local associations, and external organizers.',
      ta: 'பாடசாலைகள், விளையாட்டுக் கழகங்கள் மற்றும் சமூக அமைப்புகள்.',
    },
    feeSummary: {
      si: 'සභාව තීරණය කළ දෛනික කුලී ගාස්තුව + ආපසු ගෙවන ආරක්ෂිත ඇප තැන්පතුව.',
      en: 'Approved daily rental tariff plus a refundable security deposit.',
      ta: 'அங்கீகரிக்கப்பட்ட தினசரி வாடகை + திரும்பப் பெறக்கூடிய பாதுகாப்பு வைப்பு.',
    },
    requiredDocs: [
      { si: 'නිවැරදිව සම්පූර්ණ කළ වෙන් කිරීමේ අයදුම්පත', en: 'Completed reservation application form', ta: 'பூர்த்தி செய்யப்பட்ட முன்பதிவு விண்ணப்பம்' },
    ],
    onlinePaySupported: true,
  },
  {
    id: 'road-excavation',
    slug: 'road-excavation',
    divisionSlug: 'development',
    title: {
      si: 'මාර්ග පළුදු කිරීමට / ජල නළ සම්බන්ධතා අවසරය',
      en: 'Road Excavation & Water Pipeline Permit',
      ta: 'வீதி அகழ்வு மற்றும் நீர் குழாய் அனுமதி',
    },
    summary: {
      si: 'ජල නළ හෝ උපයෝගීතා සම්බන්ධතා සඳහා ප්‍රාදේශීය සභා මාර්ග හරහා කැණීම් සිදු කිරීමට නීත්‍යානුකූල අවසර ලබා ගැනීම.',
      en: 'Prior approval for excavating Pradeshiya Sabha roads to lay drinking water pipelines or utility lines.',
      ta: 'குடிநீர் குழாய் அல்லது பயன்பாட்டு இணைப்புகளுக்காக சபை வீதிகளை அகழ்வதற்கான அனுமதி.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනත — මාර්ග ආරක්ෂණ විධිවිධාන',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 — Road Protection Provisions',
      ta: 'பிரதேச சபைச் சட்டம் 1987 — வீதிப் பாதுகாப்பு விதிகள்',
    },
    eligibility: {
      si: 'ජල සම්පාදන හෝ උපයෝගීතා සම්බන්ධතාවක් අපේක්ෂා කරන පදිංචිකරුවන් හා ආයතන.',
      en: 'Residents and agencies requesting utility crossings on council roads.',
      ta: 'குடிநீர் அல்லது பயன்பாட்டு இணைப்பு கோரும் குடியிருப்பாளர்கள்.',
    },
    feeSummary: {
      si: 'මාර්ග ප්‍රතිසංස්කරණ ඇස්තමේන්තු ගාස්තුව (කාර්මික නිලධාරී වාර්තාව මත).',
      en: 'Road reinstatement deposit based on Technical Officer assessment.',
      ta: 'தொழில்நுட்ப உத்தியோகத்தர் மதிப்பீட்டின்படி வீதி புனரமைப்பு கட்டணம்.',
    },
    requiredDocs: [
      { si: 'මාර්ග / ජලනළ අවසර අයදුම්පත', en: 'Road excavation / Water pipeline application', ta: 'வீதி அகழ்வு / குடிநீர் குழாய் விண்ணப்பம்' },
      { si: 'ජාතික ජල සම්පාදන මණ්ඩලයේ ලිපිය (ජල නළ සඳහා)', en: 'NWSDB confirmation letter (for water lines)', ta: 'நீர் வழங்கல் சபை உறுதிப்படுத்தல் கடிதம்' },
    ],
    downloadUrl: '/assets/documents/water-pipeline-application.pdf',
  },
  {
    id: 'acreage-entertainment-tax',
    slug: 'acreage-entertainment-tax',
    divisionSlug: 'revenue',
    title: {
      si: 'අක්කර බදු සහ විනෝද බදු සේවාවන්',
      en: 'Acreage Tax & Entertainment Tax',
      ta: 'ஏக்கர் வரி மற்றும் பொழுதுபோக்கு வரி',
    },
    summary: {
      si: 'හෙක්ටයාර් 01ට වැඩි ඉඩම් සඳහා අක්කර බදු ගෙවීම සහ ප්‍රසංග හා සංදර්ශන සඳහා විනෝද බදු / නිදහස් කිරීම් ලබා ගැනීම.',
      en: 'Acreage tax payments (10% annual early discount in January) and entertainment tax assessment/exemptions for events.',
      ta: 'ஏக்கர் வரி செலுத்துதல் (ஜனவரியில் 10% தள்ளுபடி) மற்றும் நிகழ்வுகளுக்கான பொழுதுபோக்கு வரி.',
    },
    legalAuthority: {
      si: '1987 අංක 15 ප්‍රාදේශීය සභා පනත සහ විනෝද බදු ආඥාපනත',
      en: 'Pradeshiya Sabha Act No. 15 of 1987 & Entertainment Tax Ordinance',
      ta: 'பிரதேச சபைச் சட்டம் 1987 & பொழுதுபோக்கு வரி கட்டளைச்சட்டம்',
    },
    eligibility: {
      si: 'අදාළ ඉඩම් හිමිකරුවන් සහ ප්‍රසිද්ධ ප්‍රසංග / ප්‍රදර්ශන සංවිධායකයින්.',
      en: 'Eligible estate/landowners and public event organizers.',
      ta: 'தகுதியுடைய காணி உரிமையாளர்கள் மற்றும் நிகழ்வு ஏற்பாட்டாளர்கள்.',
    },
    feeSummary: {
      si: 'හෙක්ටයාරයකට රු. 10 – 50 (අක්කර බද්ද, ජනවාරි ගෙවීමේදී 10% වට්ටම) | ප්‍රවේශපත්‍ර මත විනෝද බද්ද.',
      en: 'Rs. 10–50 per hectare (10% January discount) | Ticket-based entertainment tax.',
      ta: 'ஹெக்டேருக்கு ரூ. 10–50 (ஜனவரியில் 10% தள்ளுபடி) | நுழைவுச்சீட்டு அடிப்படையில் பொழுதுபோக்கு வரி.',
    },
    requiredDocs: [
      { si: 'ඉඩම් විස්තර / උත්සව අයදුම්පත සහ ප්‍රවේශපත්‍ර අනුමැතිය', en: 'Land particulars or event ticket approval request', ta: 'காணி விபரம் அல்லது நிகழ்வு அனுமதி விண்ணப்பம்' },
    ],
  },
];
