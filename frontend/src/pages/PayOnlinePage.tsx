import React from 'react';
import {
  CreditCard,
  Store,
  Home,
  CalendarCheck,
  Receipt,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { siteConfig } from '../data/siteConfig';

export const PayOnlinePage: React.FC = () => {
  const { lang, t, pick } = useLanguage();

  const paymentOptions = [
    {
      icon: Store,
      title: { si: 'කඩ කුලී ගෙවීම් (Shop Rent)', en: 'Pay Your Shop Rent', ta: 'கடை வாடகை செலுத்துதல்' },
      desc: {
        si: 'ප්‍රාදේශීය සභාවට අයත් වෙළඳ කුටි සහ කඩ කුලී මාර්ගගතව පහසුවෙන් ගෙවන්න.',
        en: 'Settle monthly council commercial stall and shop rentals securely online.',
        ta: 'பிரதேச சபை கடை வாடகைகளை இணையவழியில் செலுத்துங்கள்.',
      },
    },
    {
      icon: Home,
      title: { si: 'වරිපනම් බදු (Assessment Tax)', en: 'Pay Assessment Tax', ta: 'மதிப்பீட்டு வரி (வரிப்பணம்)' },
      desc: {
        si: 'ඔබගේ වරිපනම් අංකය භාවිතයෙන් කාර්තු හෝ වාර්ෂික වරිපනම් බදු 24×7 ගෙවන්න.',
        en: 'Pay quarterly or annual property assessment rates anytime using your assessment number.',
        ta: 'உங்கள் மதிப்பீட்டு இலக்கத்தைப் பயன்படுத்தி 24×7 வரி செலுத்துங்கள்.',
      },
    },
    {
      icon: CalendarCheck,
      title: { si: 'මාර්ගගත වෙන් කිරීම් (Online Booking)', en: 'Online Facility & Machinery Booking', ta: 'இணையவழி முன்பதிவுகள்' },
      desc: {
        si: 'බැකෝ යන්ත්‍ර, ගලි බව්සර්, ක්‍රීඩාංගන, නගර ශාලා සහ ආදාහනාගාර මාර්ගගතව වෙන් කරවා ගන්න.',
        en: 'Reserve backhoe loaders, gully bowsers, playgrounds, town halls, and crematorium slots.',
        ta: 'கலி பவுசர், விளையாட்டு மைதானம், நகர மண்டபம் மற்றும் தகனசாலை முன்பதிவு.',
      },
    },
    {
      icon: Receipt,
      title: { si: 'වෙනත් ගෙවීම් (Other Payments)', en: 'Other Council Payments', ta: 'ஏனைய கட்டணங்கள்' },
      desc: {
        si: 'වෙළඳ බලපත්‍ර, ව්‍යාපාර බදු සහ වෙනත් ප්‍රාදේශීය සභා ගාස්තු සඳහා පිවිසෙන්න.',
        en: 'Pay license fees, miscellaneous permits, and other approved council tariffs.',
        ta: 'அனுமதிப்பத்திரங்கள் மற்றும் ஏனைய சபை கட்டணங்களைச் செலுத்த.',
      },
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="24×7 e-Local Government"
        title={lang === 'si' ? 'මාර්ගගත ගෙවීම් සේවාව' : lang === 'ta' ? 'இணையவழி கட்டண சேவை' : '24×7 Online Payment Services'}
        subtitle={
          lang === 'si'
            ? 'ඔබගේ පහසුව සඳහා පළාත් පාලන සේවාවන් වඩාත් සමීප කරමින්, රජයේ නිල eLG පද්ධතිය හරහා ආරක්ෂිතව ගෙවීම් සිදු කරන්න.'
            : 'Make secure, instant 24×7 payments through Sri Lanka’s official e-Local Government (eLG) payment gateway.'
        }
        breadcrumbCurrent={t('payOnline')}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {/* Security Assurance Notice */}
        <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-200 text-emerald-950">
          <ShieldCheck className="h-5 w-5 mt-0.5 shrink-0 text-emerald-700" />
          <p className="text-xs sm:text-sm leading-relaxed">
            {lang === 'si'
              ? 'සියලුම මාර්ගගත ගෙවීම් ශ්‍රී ලංකා රජයේ නිල e-Local Government (elgservices.lk) ආරක්ෂිත ගෙවීම් ද්වාරය හරහා සිදු කෙරේ. මෙම වෙබ් අඩවිය ඔබගේ කාඩ්පත් තොරතුරු කිසිවිටෙක ගබඩා නොකරයි.'
              : 'All online payments are processed exclusively through the official Sri Lankan Government e-Local Government gateway (elgservices.lk). This website never collects or stores your banking or card details.'}
          </p>
        </div>

        {/* Payment Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {paymentOptions.map((opt, idx) => {
            const Icon = opt.icon;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 ring-1 ring-[#EDEFF2] hover:ring-[#FFCD05] hover:shadow-lg transition-all"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold text-[#111518]">
                    {pick(opt.title)}
                  </h2>
                  <p className="mt-2 text-sm text-[#525C65] leading-relaxed">
                    {pick(opt.desc)}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EDEFF2]">
                  <a
                    href={siteConfig.elgPayPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FFCD05] px-5 py-2.5 text-xs font-bold text-[#111518] hover:bg-[#F7B500] transition-colors"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>{lang === 'si' ? 'eLG ද්වාරයට පිවිසෙන්න' : 'Proceed to eLG Portal'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
