import type { Attraction } from '../types';

export const attractions: Attraction[] = [
  {
    id: 'bathalegala',
    slug: 'bathalegala',
    name: {
      si: 'බතලේගල (බයිබල් පර්වතය)',
      en: 'Bathalegala (Bible Rock)',
      ta: 'பத்தலேகல (பைபிள் பாறை)',
    },
    subtitle: {
      si: 'ශ්‍රී ලංකාවේ තේජාන්විත ඓතිහාසික කඳු මුදුන',
      en: 'Iconic 798m Table-Top Mountain Landmark',
      ta: '798 மீட்டர் உயரமுள்ள வரலாற்றுச் சிறப்புமிக்க மலை',
    },
    elevationOrDistance: {
      si: 'උස මීටර් 798 (අඩි 2,618)',
      en: '798m (2,618 ft) Elevation',
      ta: 'உயரம் 798 மீ (2,618 அடி)',
    },
    bestTime: {
      si: 'දෙසැම්බර් – මාර්තු / ජූලි – සැප්තැම්බර්',
      en: 'Dec – Mar & Jul – Sep',
      ta: 'டிசம்பர் – மார்ச் / ஜூலை – செப்டம்பர்',
    },
    summary: {
      si: 'කෑගල්ල දිස්ත්‍රික්කයේ අරණායක පිහිටි බතලේගල පර්වතය විවෘත කළ පොතක හැඩය ගන්නා අතර, මුදුනට නැගීමෙන් මධ්‍යම කඳුකරය, අලගල්ල සහ නකල්ස් කඳුවැටිවල අංශක 360ක මනරම් දසුනක් නැරඹිය හැකිය.',
      en: 'Rising 798m above sea level in Aranayake, Bathalegala resembles an open book and rewards hikers with breathtaking 360-degree panoramic views of the Central Highlands, Alagalla, and Knuckles ranges.',
      ta: 'அரநாயக்கவில் கடல் மட்டத்திலிருந்து 798 மீ உயரத்தில் அமைந்துள்ள பத்தலேகல மலையின் உச்சியிலிருந்து மத்திய மலைநாட்டின் 360 பாகை அழகை ரசிக்கலாம்.',
    },
    highlights: [
      { si: 'පැය 1.5 – 2ක සුන්දර කඳු නැගීමේ මංපෙත', en: '1.5–2 hour scenic village & forest hike', ta: '1.5–2 மணி நேர மலை ஏற்றப் பாதை' },
      { si: 'හිරු උදාව සහ මීදුම සහිත අංශක 360 දසුන', en: 'Unforgettable sunrise & 360° misty vistas', ta: 'சூரிய உதயம் மற்றும் 360° காட்சி' },
    ],
    image: '/assets/images/attraction-bathalegala.jpg',
  },
  {
    id: 'asupini-ella',
    slug: 'asupini-ella',
    name: {
      si: 'අසුපිනි ඇල්ල',
      en: 'Asupini Ella Waterfall',
      ta: 'அசுபினி அருவி',
    },
    subtitle: {
      si: 'අරණායක සිත් ඇදගන්නා ස්වභාවික දිය ඇල්ල',
      en: 'Cascading 30m Highland Waterfall',
      ta: 'அரநாயக்கவின் அழகிய 30 மீட்டர் நீர்வீழ்ச்சி',
    },
    elevationOrDistance: {
      si: 'උස මීටර් 30 • අරණායක සිට කි.මී. 6',
      en: '30m High • 6 km from Aranayake',
      ta: '30 மீ உயரம் • அரநாயக்கவிலிருந்து 6 கி.மீ',
    },
    bestTime: {
      si: 'වසර පුරා (වැසි සමයේදී වඩාත් දර්ශනීයයි)',
      en: 'Year-round (most dramatic after rains)',
      ta: 'ஆண்டு முழுவதும்',
    },
    summary: {
      si: 'තේ සහ රබර් වතු මැදින් පිහිටි මීටර් 30ක් උස අසුපිනි ඇල්ල පුරාණ ජනප්‍රවාදයකට බැඳී ඇති අතර, සන්සුන් ස්වභාවික පරිසරයක් සහ ඡායාරූපකරණයට කදිම තෝතැන්නකි.',
      en: 'Nestled amid lush tea and rubber plantations 6 km from Aranayake, the 30-meter Asupini Ella pairs ancient royal folklore with serene cascading waters and rich biodiversity.',
      ta: 'தேயிலை மற்றும் இறப்பர் தோட்டங்களுக்கு நடுவில் அமைந்துள்ள 30 மீ உயர அசுபினி அருவி அமைதியான இயற்கை சூழலை வழங்குகிறது.',
    },
    highlights: [
      { si: 'මාර්ගයෙන් පහසුවෙන් ළඟා විය හැකිය', en: 'Easy road access for families', ta: 'குடும்பங்களுக்கு எளிதில் அணுகக்கூடியது' },
      { si: 'සොබාදහම් ඡායාරූපකරණය සහ විනෝද චාරිකා', en: 'Ideal for nature photography & picnics', ta: 'இயற்கை புகைப்படம் மற்றும் சுற்றுலா' },
    ],
    image: '/assets/images/attraction-asupini-ella.jpg',
  },
  {
    id: 'devanagala',
    slug: 'devanagala',
    name: {
      si: 'දෙවනගල පූජනීය පර්වත බලකොටුව',
      en: 'Devanagala Sacred Rock Fortress',
      ta: 'தேவனகல புனித பாறைக் கோட்டை',
    },
    subtitle: {
      si: 'අනුරාධපුර යුගය දක්වා දිවෙන ඓතිහාසික පුදබිම',
      en: 'Ancient Buddhist Heritage & Historic Fortress',
      ta: 'பண்டைய பௌத்த பாரம்பரியம் & வரலாற்றுத் தளம்',
    },
    elevationOrDistance: {
      si: 'ඓතිහාසික පුරාවිද්‍යා ස්ථානය',
      en: 'Archaeological Heritage Site',
      ta: 'தொல்பொருள் பாரம்பரியத் தளம்',
    },
    bestTime: {
      si: 'උදෑසන හා සවස් කාලය',
      en: 'Early Morning & Late Afternoon',
      ta: 'காலை மற்றும் மாலை வேளைகள்',
    },
    summary: {
      si: 'අනුරාධපුර රාජධානි යුගය දක්වා දිවෙන ඉතිහාසයක් ඇති දෙවනගල පුරාණ විහාරස්ථාන, ස්ථූප, බෝධි වෘක්ෂ සහ අවට ප්‍රදේශයේ මනරම් දර්ශනවලින් සමන්විත පූජනීය බිමකි.',
      en: 'Steeped in history dating back to the Anuradhapura era, Devanagala blends ancient stupas, sacred Bodhi trees, rock inscriptions, and sweeping valley views.',
      ta: 'அநுராதபுர கால வரலாற்றைக் கொண்ட தேவனகல பண்டைய விகாரைகள், தூபிகள் மற்றும் மலைக்காட்சிகளைக் கொண்ட புனிதத் தலமாகும்.',
    },
    highlights: [
      { si: 'පුරාණ ශිලා ලේඛන සහ ඓතිහාසික විහාරය', en: 'Ancient rock inscriptions & temple complex', ta: 'பண்டைய கல்வெட்டுகள் & விகாரை' },
      { si: 'සන්සුන් භාවනා සහ වන්දනා පරිසරය', en: 'Tranquil pilgrimage & meditation site', ta: 'அமைதியான வழிபாட்டுத் தளம்' },
    ],
    image: '/assets/images/attraction-devanagala.jpg',
  },
  {
    id: 'sadaraja',
    slug: 'sadaraja',
    name: {
      si: 'සදරාජ වන අරණ',
      en: 'Sadaraja Forest Monastery',
      ta: 'சதராஜ வன ஆலயம்',
    },
    subtitle: {
      si: 'අරණායක සැඟවුණු ආධ්‍යාත්මික වන අභයභූමිය',
      en: 'Tranquil Forest Hermitage & Sanctuary',
      ta: 'அமைதியான ஆன்மீக வன சரணாலயம்',
    },
    elevationOrDistance: {
      si: 'වන අභයභූමිය සහ ආරණ්‍ය සේනාසනය',
      en: 'Forest Sanctuary & Hermitage',
      ta: 'வன சரணாலயம் & தியான மையம்',
    },
    bestTime: {
      si: 'වසර පුරා (නිහඬව ගෞරවනීයව පිවිසෙන්න)',
      en: 'Year-round (quiet, respectful visits)',
      ta: 'ஆண்டு முழுவதும்',
    },
    summary: {
      si: 'ඝන හරිත වනාන්තරය මධ්‍යයේ පිහිටි සදරාජ වන අරණ භාවනාව, ආධ්‍යාත්මික සංවරය සහ පාරිසරික ජෛව විවිධත්වය අත්විඳීමට කදිම නිස්කලංක පුදබිමකි.',
      en: 'Hidden deep within dense green woodland, Sadaraja Forest Monastery offers a serene haven for Buddhist meditation, ancient forest paths, and birdwatching.',
      ta: 'அடர்ந்த பசுமை வனத்திற்கு நடுவில் அமைந்துள்ள சதராஜ வன ஆலயம் தியானம் மற்றும் இயற்கை அமைதிக்கான உன்னத இடமாகும்.',
    },
    highlights: [
      { si: 'පුරාණ බෝධි වෘක්ෂ සහ භාවනා කුටි', en: 'Ancient Bodhi tree & serene meditation paths', ta: 'பழமையான போதி மரம் & தியானப் பாதைகள்' },
      { si: 'ඉහළ ශාක හා පක්ෂි ජෛව විවිධත්වය', en: 'Rich native flora and birdlife', ta: 'அரிய தாவரங்கள் மற்றும் பறவைகள்' },
    ],
    image: '/assets/images/attraction-sadaraja.jpg',
  },
  {
    id: 'salawa',
    slug: 'salawa',
    name: {
      si: 'සාලාව රජමහා විහාරය',
      en: 'Salawa Rajamaha Viharaya',
      ta: 'சாலாவ ரஜமஹா விகாரை',
    },
    subtitle: {
      si: 'කෑගල්ල දිස්ත්‍රික්කයේ පූජනීය බෞද්ධ උරුමයක්',
      en: 'Revered Ancient Royal Buddhist Temple',
      ta: 'பழமையான அரச பௌத்த விகாரை',
    },
    elevationOrDistance: {
      si: 'ඓතිහාසික රජමහා විහාරය',
      en: 'Historic Rajamaha Viharaya',
      ta: 'வரலாற்று ரஜமஹா விகாரை',
    },
    bestTime: {
      si: 'වසර පුරා (පොහොය දිනවල විශේෂයි)',
      en: 'Year-round (special on Poya days)',
      ta: 'ஆண்டு முழுவதும்',
    },
    summary: {
      si: 'සන්සුන් වාතාවරණය සහ පුරාණ ඓතිහාසික වැදගත්කම සඳහා ප්‍රසිද්ධ සාලාව රජමහා විහාරය අරණායක බෞද්ධ සංස්කෘතික උරුමයේ සුවිශේෂී සලකුණකි.',
      en: 'Celebrated for its serene atmosphere and centuries-old Buddhist heritage, Salawa Rajamaha Viharaya stands as a timeless cultural landmark of Aranayake.',
      ta: 'பல நூற்றாண்டுகள் பழமையான சாலாவ ரஜமஹா விகாரை அரநாயக்கவின் பௌத்த கலாசாரத்தின் முக்கிய அடையாளமாகும்.',
    },
    highlights: [
      { si: 'සාම්ප්‍රදායික බෞද්ධ ගෘහ නිර්මාණ ශිල්පය', en: 'Traditional temple art & architecture', ta: 'பாரம்பரிய விகாரை கலை & கட்டிடக்கலை' },
      { si: 'වන්දනාකරුවන්ට හා සංචාරකයින්ට නිස්කලංක පරිසරය', en: 'Peaceful sanctuary for devotees and visitors', ta: 'பக்தர்களுக்கான அமைதியான சூழல்' },
    ],
    image: '/assets/images/attraction-salawa.jpg',
  },
];
