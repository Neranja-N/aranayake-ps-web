import type { LocalizedText } from '../types';

export const siteConfig = {
  domain: 'aranayake.ps.gov.lk',
  established: '1988-01-01',
  areaSqKm: '118.84',
  phone: '035 2258075',
  phoneHref: 'tel:+94352258075',
  mobile: '071 813 7471',
  mobileHref: 'tel:+94718137471',
  fax: '035 2258075',
  email: 'aranayakeps@gmail.com',
  facebook: 'https://www.facebook.com/aranayake.pradeshiyasabha',
  whatsapp: 'https://wa.link/muim7x',
  elgPayPortal: 'https://elgservices.lk',
  mapsUrl: 'https://maps.app.goo.gl/iQ6VWmhFhnjHqVs19',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Aranayake+Pradeshiya+Sabha,+Dippitiya,+Aranayake,+Sri+Lanka&output=embed',
  address: {
    si: 'දිප්පිටිය, අරණායක, ශ්‍රී ලංකාව.',
    en: 'Dippitiya, Aranayake, Sri Lanka.',
    ta: 'திப்பிட்டிய, அரநாயக்க, இலங்கை.',
  } satisfies LocalizedText,
  vision: {
    si: '“ගුණාත්මක සේවාවක් තුළින් අභිමානවත් බල ප්‍රදේශයක්.”',
    en: '“A proud local authority jurisdiction achieved through quality public service.”',
    ta: '“தரமான பொதுச் சேவையின் ஊடாக பெருமைமிகு அதிகாரப் பிரதேசம்.”',
  } satisfies LocalizedText,
  mission: {
    si: '“අප සතු මානව හා භෞතික සම්පත් ගුණාත්මකව කළමනාකරණය කර ගනිමින් ප්‍රාදේශීය සභා බල ප්‍රදේශයේ පුරවැසියන්ගේ ජීවන තත්වය නංවාලීමට දායක වීම.”',
    en: '“To uplift the quality of life of citizens within the Pradeshiya Sabha jurisdiction by effectively and sustainably managing our human and physical resources.”',
    ta: '“எமது மனித மற்றும் பௌதீக வளங்களைத் தரமாக முகாமைத்துவம் செய்து பிரதேச சபை குடிமக்களின் வாழ்க்கைத் தரத்தை உயர்த்துவதற்குப் பங்களித்தல்.”',
  } satisfies LocalizedText,
  govLinks: [
    {
      label: {
        si: 'රාජ්‍ය පරිපාලන හා පළාත් පාලන අමාත්‍යාංශය',
        en: 'Ministry of Public Administration & Local Govt',
        ta: 'பொது நிருவாக மற்றும் உள்ளூராட்சி அமைச்சு',
      },
      url: 'https://www.pubad.gov.lk',
    },
    {
      label: {
        si: 'සබරගමුව පළාත් සභාව',
        en: 'Sabaragamuwa Provincial Council',
        ta: 'சபரகமுவ மாகாண சபை',
      },
      url: 'https://www.sg.gov.lk',
    },
    {
      label: {
        si: 'ප්‍රාදේශීය ලේකම් කාර්යාලය - අරණායක',
        en: 'Divisional Secretariat - Aranayake',
        ta: 'பிரதேச செயலகம் - அரநாயக்க',
      },
      url: 'https://www.aranayake.ds.gov.lk',
    },
    {
      label: {
        si: 'e-Local Government මාර්ගගත ගෙවීම් (eLG)',
        en: 'e-Local Government Payment Portal',
        ta: 'இணையவழி உள்ளூராட்சி கட்டண தளம் (eLG)',
      },
      url: 'https://elgservices.lk',
    },
  ],
};
