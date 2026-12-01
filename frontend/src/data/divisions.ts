import type { Division } from '../types';

export const divisions: Division[] = [
  {
    id: 'public-utilities',
    slug: 'public-utilities',
    icon: 'droplets',
    name: {
      si: 'පොදු උපයෝගීතා අංශය',
      en: 'Public Utilities Division',
      ta: 'பொதுப் பயன்பாடுகள் பிரிவு',
    },
    shortDesc: {
      si: 'පදිංචිකරුවන්ගේ ජීවන තත්ත්වය ඉහළ නැංවීම සඳහා කසල කළමනාකරණය, සෞඛ්‍යාරක්ෂාව, ජල සැපයුම සහ පාරිසරික සනීපාරක්ෂාව පවත්වාගෙන යයි.',
      en: 'Maintains waste collection, recycling, public sanitation, vector-borne disease prevention, and drainage infrastructure.',
      ta: 'கழிவு முகாமைத்துவம், சுகாதாரம், நீர் வழங்கல் மற்றும் சுற்றுச்சூழல் தூய்மையைப் பராமரிக்கிறது.',
    },
    goal: {
      si: 'පාරිසරික ගැටලු අවම කරමින් සෞන්දර්යයෙන් පිරි සෞඛ්‍ය සම්පන්න දැකුම්කළු නගරයක් ප්‍රදේශයේ ජනතාවට උරුමකර දීම.',
      en: 'To deliver a clean, healthy, and environmentally sustainable township for all residents of Aranayake.',
      ta: 'சுற்றுச்சூழல் பிரச்சினைகளைக் குறைத்து, ஆரோக்கியமான மற்றும் அழகிய நகரத்தை மக்களுக்கு உருவாக்கித் தருதல்.',
    },
    objectives: [
      {
        si: 'අරණායක බල ප්‍රදේශයේ දියුණු ගම් ප්‍රදේශ ආවරණය වන පරිදි කසල ඒකරාශී කිරීම හා නිසි පරිදි බැහැර කිරීම.',
        en: 'Systematic collection and responsible disposal of solid waste across developed towns and villages.',
        ta: 'அரநாயக்க பிரதேசத்தின் கிராமங்கள் மற்றும் நகரங்களில் கழிவுகளை முறையாகச் சேகரித்து அகற்றுதல்.',
      },
      {
        si: 'නොදිරන කසල ප්‍රතිචක්‍රීකරණ වැඩසටහන් සඳහා යොමු කිරීම.',
        en: 'Directing non-biodegradable waste into structured recycling initiatives.',
        ta: 'மக்காத கழிவுகளை மீள்சுழற்சித் திட்டங்களுக்கு அனுப்புதல்.',
      },
      {
        si: 'බෝවන රෝග (ඩෙංගු ඇතුළු) මැඩපැවැත්වීම සඳහා අනෙකුත් රාජ්‍ය ආයතන සමඟ ඒකාබද්ධ වැඩසටහන් ක්‍රියාත්මක කිරීම.',
        en: 'Joint disease-prevention drives (including dengue control) with MOH, Police, and Divisional Secretariat.',
        ta: 'டெங்கு உள்ளிட்ட தொற்று நோய்களைக் கட்டுப்படுத்த அரச நிறுவனங்களுடன் இணைந்து செயற்படுதல்.',
      },
      {
        si: 'දියුණු අපජල කාණු පද්ධතියක් සකස් කිරීම සහ මහජන දැනුවත් කිරීමේ වැඩසටහන් පැවැත්වීම.',
        en: 'Developing proper storm/wastewater drainage networks and conducting public health awareness.',
        ta: 'முறையான வடிகால் அமைப்புகளை உருவாக்குதல் மற்றும் பொதுமக்கள் விழிப்புணர்வு நிகழ்வுகள்.',
      },
    ],
  },
  {
    id: 'revenue',
    slug: 'revenue',
    icon: 'coins',
    name: {
      si: 'ආදායම් අංශය',
      en: 'Revenue Division',
      ta: 'வருமானப் பிரிவு',
    },
    shortDesc: {
      si: 'මූල්‍ය විනිවිදභාවය සහ කාර්යක්ෂමතාව සහතික කරමින් ප්‍රජා සේවා සහ ව්‍යාපෘති සඳහා දේශීය බදු, බලපත්‍ර හා ගාස්තු කළමනාකරණය කරයි.',
      en: 'Manages local taxes, assessment rates, trade licenses, and council property rentals to fund community services transparently.',
      ta: 'சமூக சேவைகளுக்கு நிதியளிக்க உள்ளூர் வரிகள், வர்த்தக அனுமதிப்பத்திரங்கள் மற்றும் கட்டணங்களை நிர்வகிக்கிறது.',
    },
    goal: {
      si: 'අදාළ වර්ෂයේ අයවැය ලේඛනයෙන් අපේක්ෂිත ආදායම 100%ක් හා හිඟ ආදායම් 100%ක් අය කර ගැනීම සහ නව ආදායම් උත්පාදක ව්‍යාපෘති හඳුනා ගැනීම.',
      en: 'Achieving 100% collection of budgeted annual and arrears revenue while identifying sustainable new income sources.',
      ta: 'வருடாந்த மதிப்பிடப்பட்ட வருமானம் மற்றும் நிலுவை வரிகளை 100% வசூலித்து புதிய வருமான வழிகளை உருவாக்குதல்.',
    },
    objectives: [
      {
        si: 'අදාළ වර්ෂයේ අයවැය ගත ආදායම හා හිඟව පැවති බදු මුදල් වර්ෂය තුළ 100%ක් අය කර ගැනීම.',
        en: 'Complete 100% collection of current year revenue and outstanding tax arrears within the fiscal year.',
        ta: 'நடப்பு ஆண்டு வருமானம் மற்றும் நிலுவை வரிகளை 100% வசூலித்தல்.',
      },
      {
        si: 'බදු ගෙවන්නන් දැනුවත් කිරීම සහ මාර්ගගත ගෙවීම් (eLG) පහසුකම් ප්‍රවර්ධනය කිරීම.',
        en: 'Educating taxpayers and promoting convenient 24x7 online eLG payment options.',
        ta: 'வரி செலுத்துவோருக்கு விழிப்புணர்வூட்டல் மற்றும் 24x7 இணையவழி கட்டண வசதிகளை ஊக்குவித்தல்.',
      },
      {
        si: 'ගාස්තු ගෙවීම් පැහැර හරින්නන් සඳහා නීත්‍යානුකූල පියවර විනිවිදභාවයෙන් ක්‍රියාත්මක කිරීම.',
        en: 'Enforcing lawful and fair compliance procedures for defaulted dues.',
        ta: 'கட்டணம் செலுத்தத் தவறுபவர்கள் மீது சட்டரீதியான நடவடிக்கைகளை நியாயமாக மேற்கொள்ளுதல்.',
      },
    ],
  },
  {
    id: 'development',
    slug: 'development',
    icon: 'hard-hat',
    name: {
      si: 'සංවර්ධන අංශය',
      en: 'Development Division',
      ta: 'அபிவிருத்திப் பிரிவு',
    },
    shortDesc: {
      si: 'තිරසාර වර්ධනයක් සඳහා මාර්ග පද්ධති, පානීය ජල ව්‍යාපෘති, වීදි ආලෝකකරණය සහ ගොඩනැගිලි සැලසුම් නියාමනය මෙහෙයවයි.',
      en: 'Plans and delivers rural roads, street lighting, drinking water schemes, and regulates safe building construction.',
      ta: 'வீதி அபிவிருத்தி, வீதி விளக்குகள், குடிநீர் திட்டங்கள் மற்றும் கட்டிட அனுமதிகளை நிர்வகிக்கிறது.',
    },
    goal: {
      si: 'සහභාගීත්ව සැලැසුම්කරණය තුළින් බල ප්‍රදේශයේ මූලික යටිතල පහසුකම් හා සංවර්ධන කටයුතු මනා ලෙස කළමනාකරණය කර ජන ජීවිතය නගා සිටුවීම.',
      en: 'Uplifting community living standards through participatory infrastructure planning and sustainable civil works.',
      ta: 'பங்கேற்புத் திட்டமிடல் மூலம் அடிப்படை உட்கட்டமைப்பு வசதிகளை மேம்படுத்தி மக்களின் வாழ்வாதாரத்தை உயர்த்துதல்.',
    },
    objectives: [
      {
        si: 'ප්‍රාදේශීය සභාව සතු මාර්ග පද්ධතිය නීත්‍යානුකූල කිරීම හා ග්‍රාමීය මාර්ග සංවර්ධනය.',
        en: 'Gazetting, legalizing, and upgrading the Pradeshiya Sabha rural road network.',
        ta: 'பிரதேச சபைக்குச் சொந்தமான வீதிகளைச் சட்டப்பூர்வமாக்கி மேம்படுத்துதல்.',
      },
      {
        si: 'පානීය ජල පහසුකම් සඳහා පොදු නළ ලිං හා ජල නළ පද්ධති සැකසීම.',
        en: 'Expanding community tube wells and rural drinking water pipelines.',
        ta: 'குடிநீர் வசதிக்காக பொதுக் குழாய்க்கிணறுகள் மற்றும் குழாய் அமைப்புகளை ஏற்படுத்துதல்.',
      },
      {
        si: 'වීදි ආලෝකකරණය සඳහා වීදි ලාම්පු සවි කිරීම හා නඩත්තු කිරීම.',
        en: 'Installing and maintaining energy-efficient street lamps across the jurisdiction.',
        ta: 'பிரதேசம் முழுவதும் வீதி விளக்குகளைப் பொருத்துதல் மற்றும் பராமரித்தல்.',
      },
      {
        si: 'ගොඩනැගිලි සැලසුම් අනුමත කිරීම සහ අනවසර ඉදිකිරීම් වැළැක්වීම.',
        en: 'Approving compliant building plans and preventing unauthorized constructions.',
        ta: 'கட்டிடத் திட்டங்களுக்கு அனுமதி வழங்கல் மற்றும் சட்டவிரோத கட்டுமானங்களைத் தடுத்தல்.',
      },
    ],
  },
  {
    id: 'institutional',
    slug: 'institutional',
    icon: 'building',
    name: {
      si: 'ආයතනික අංශය',
      en: 'Institutional & Admin Division',
      ta: 'நிறுவன மற்றும் நிருவாகப் பிரிவு',
    },
    shortDesc: {
      si: 'සුමට සභා මෙහෙයුම් සහතික කිරීම සඳහා මානව සම්පත්, කාර්ය සාධන ඇගයීම්, ලේඛනාගාර සහ පරිපාලන කටයුතු හසුරුවයි.',
      en: 'Oversees human resources, staff capacity building, award-winning archive management, legal affairs, and council administration.',
      ta: 'மனித வளம், ஆவணக் காப்பகம், சட்ட விவகாரங்கள் மற்றும் சபை நிருவாகத்தைக் கையாள்கிறது.',
    },
    goal: {
      si: 'කාර්ය මණ්ඩලයේ පුහුණු අවශ්‍යතා හඳුනාගෙන සේවා සුරක්ෂිතතාවය හා අභිප්‍රේරණය තුළින් කාර්යක්ෂම හා ඵලදායී කාර්ය මණ්ඩලයක් බිහිකිරීම.',
      en: 'Building a motivated, skilled, and citizen-centric public workforce through structured training and modern administration.',
      ta: 'பயிற்சி மற்றும் ஊக்குவிப்பு மூலம் திறமையான, உற்பத்தித்திறன் கொண்ட பணியாளர்களை உருவாக்குதல்.',
    },
    objectives: [
      {
        si: 'නව කළමනාකරණ සංකල්ප සහ නිවැරදි කාර්යාල ක්‍රමවේද හඳුන්වා දීම.',
        en: 'Implementing modern public management practices and streamlined office workflows.',
        ta: 'நவீன முகாமைத்துவ மற்றும் அலுவலக நடைமுறைகளை அறிமுகப்படுத்துதல்.',
      },
      {
        si: 'නිසි කලට කාර්ය සාධන ඇගයීම් සහ සේවා අවශ්‍යතා මත පුහුණුවීම් ලබා දීම.',
        en: 'Conducting timely performance appraisals and continuous professional development.',
        ta: 'உரிய நேரத்தில் செயல்திறன் மதிப்பீடு மற்றும் தொழிற்பயிற்சிகளை வழங்குதல்.',
      },
      {
        si: 'සබරගමුව පළාතේ ප්‍රථම ස්ථානය දිනාගත් විශිෂ්ට ලේඛනාගාර පද්ධතිය පවත්වාගෙන යාම.',
        en: 'Maintaining our Sabaragamuwa Province 1st-place award-winning records and archive management system.',
        ta: 'சபரகமுவ மாகாணத்தில் முதலிடம் பெற்ற சிறந்த ஆவணக் காப்பக முறையைப் பேணுதல்.',
      },
    ],
  },
  {
    id: 'accounts',
    slug: 'accounts',
    icon: 'calculator',
    name: {
      si: 'ගිණුම් අංශය',
      en: 'Accounts & Finance Division',
      ta: 'கணக்குப் பிரிவு',
    },
    shortDesc: {
      si: 'අයවැයකරණය, මූල්‍ය වාර්තාකරණය, අභ්‍යන්තර විගණනය සහ රාජ්‍ය ප්‍රසම්පාදන කටයුතු විනිවිදභාවයෙන් කළමනාකරණය කරයි.',
      en: 'Manages annual budgets, monthly/final financial statements, internal audits, stores, and public procurement with full integrity.',
      ta: 'வரவு செலவுத் திட்டம், நிதி அறிக்கைகள், உள்ளக கணக்காய்வு மற்றும் கொள்முதல் நடவடிக்கைகளை வெளிப்படைத்தன்மையுடன் நிர்வகிக்கிறது.',
    },
    goal: {
      si: 'ප්‍රාදේශීය සභා අයවැය ප්‍රතිපාදන සීමාව තුළ මුදල් හා සම්පත් පරිභෝජනය කරමින් නියමිත දිනට මාසික හා වාර්ෂික මූල්‍ය ප්‍රකාශන විනිවිදභාවයෙන් ඉදිරිපත් කිරීම.',
      en: 'Ensuring strict fiscal discipline within budget allocations and submitting accurate monthly and annual financial statements on schedule.',
      ta: 'வரவு செலவுத் திட்ட வரம்பிற்குள் நிதியை முறையாகப் பயன்படுத்தி மாதாந்த மற்றும் வருடாந்த நிதி அறிக்கைகளை உரிய நேரத்தில் சமர்ப்பித்தல்.',
    },
    objectives: [
      {
        si: 'සෑම මසකම 15 වන දිනට පෙර මාසික ගිණුම් වාර්තා සහ මාර්තු 31ට පෙර වර්ෂ අවසාන ගිණුම් ඉදිරිපත් කිරීම.',
        en: 'Publishing monthly accounts before the 15th of each month and final annual accounts before March 31.',
        ta: 'மாதாந்த கணக்குகளை 15ஆம் திகதிக்கு முன்னரும், வருடாந்த இறுதிக் கணக்குகளை மார்ச் 31க்கு முன்னரும் சமர்ப்பித்தல்.',
      },
      {
        si: 'අභ්‍යන්තර විගණන සැලැස්මට අනුව විගණන කටයුතු සිදුකර දෝෂ අවම කිරීම.',
        en: 'Executing structured internal audits to ensure accuracy and zero financial irregularities.',
        ta: 'உள்ளக கணக்காய்வு திட்டத்தின்படி தவறுகளைத் தவிர்த்து வெளிப்படைத்தன்மையை உறுதிப்படுத்தல்.',
      },
      {
        si: 'ප්‍රසම්පාදන ක්‍රියාවලියට අනුකූලව රාජ්‍ය මිලදී ගැනීම් හා පළාතේ විශිෂ්ටතම තොග ගබඩාව පවත්වාගෙන යාම.',
        en: 'Conducting compliant public procurement and operating our award-winning provincial 1st-place stores facility.',
        ta: 'அரச கொள்முதல் விதிமுறைகளின்படி கொள்முதல் மற்றும் மாகாணத்தின் சிறந்த களஞ்சியசாலையைப் பராமரித்தல்.',
      },
    ],
    keyFunctions: [
      { si: 'අවංකභාවය (Integrity)', en: 'Integrity in financial stewardship', ta: 'நிதி நிர்வாகத்தில் நேர்மை' },
      { si: 'විනිවිදභාවය (Transparency)', en: 'Full openness in public accounts', ta: 'வெளிப்படைத்தன்மை' },
      { si: 'වගවීම (Accountability)', en: 'Strict adherence to Financial Regulations', ta: 'பொறுப்புக்கூறல்' },
      { si: 'අපක්ෂපාතීත්වය (Impartiality)', en: 'Fair, unbiased financial decisions', ta: 'நடுநிலைமை' },
    ],
  },
];
