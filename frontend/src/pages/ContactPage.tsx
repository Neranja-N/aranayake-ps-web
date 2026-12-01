import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Smartphone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { siteConfig } from '../data/siteConfig';

export const ContactPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`[Aranayake PS Web] ${subject || 'Citizen Inquiry'}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  const contactCards = [
    {
      icon: MapPin,
      label: { si: 'ලිපිනය', en: 'Physical Address', ta: 'முகவரி' },
      value: pick(siteConfig.address),
      href: siteConfig.mapsUrl,
    },
    {
      icon: Phone,
      label: { si: 'දුරකථන / ෆැක්ස්', en: 'Telephone & Fax', ta: 'தொலைபேசி / தொலைநகல்' },
      value: siteConfig.phone,
      href: siteConfig.phoneHref,
    },
    {
      icon: Smartphone,
      label: { si: 'ජංගම දුරකථන / WhatsApp', en: 'Mobile / Hotline', ta: 'கைபேசி / WhatsApp' },
      value: siteConfig.mobile,
      href: siteConfig.mobileHref,
    },
    {
      icon: Mail,
      label: { si: 'විද්‍යුත් තැපෑල', en: 'Email Address', ta: 'மின்னஞ்சல்' },
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Clock,
      label: { si: 'කාර්යාල වේලාවන්', en: 'Office Hours', ta: 'அலுவலக நேரம்' },
      value: t('officeHoursValue'),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t('siteName')}
        title={lang === 'si' ? 'අප හා සම්බන්ධ වන්න' : lang === 'ta' ? 'எம்முடன் தொடர்பு கொள்ளுங்கள்' : 'Contact Aranayake Pradeshiya Sabha'}
        subtitle={
          lang === 'si'
            ? 'විමසීම්, යෝජනා, පැමිණිලි හෝ මහජන සේවා සහය සඳහා අපගේ දිප්පිටිය ප්‍රධාන කාර්යාලය අමතන්න.'
            : 'Reach out to our Dippitiya head office for inquiries, suggestions, public service support, or official correspondence.'
        }
        breadcrumbCurrent={t('navContact')}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            const inner = (
              <div className="h-full rounded-2xl bg-white p-5 ring-1 ring-[#EDEFF2] hover:ring-[#FFCD05] hover:shadow-md transition-all">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508] mb-3">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-xs font-bold text-[#714508]">{pick(card.label)}</div>
                <div className="mt-1 text-sm font-bold text-[#111518] tabular-nums break-words">
                  {card.value}
                </div>
              </div>
            );
            return card.href ? (
              <a
                key={idx}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {inner}
              </a>
            ) : (
              <div key={idx}>{inner}</div>
            );
          })}
        </div>

        {/* Map + Inquiry Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Map */}
          <div className="lg:col-span-6 overflow-hidden rounded-3xl bg-white ring-1 ring-[#EDEFF2] shadow-sm flex flex-col">
            <iframe
              title="Aranayake Pradeshiya Sabha Location"
              src={siteConfig.mapsEmbedUrl}
              className="w-full h-96 lg:h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-6 rounded-3xl bg-white p-6 sm:p-8 ring-1 ring-[#EDEFF2] shadow-sm">
            <h2 className="text-xl font-extrabold text-[#111518]">
              {lang === 'si'
                ? 'ඔබගේ අදහස්, යෝජනා සහ පැමිණිලි යොමු කරන්න'
                : lang === 'ta'
                ? 'உங்கள் கருத்துகள் மற்றும் முறைப்பாடுகளை அனுப்பவும்'
                : 'Send Suggestions, Inquiries & Feedback'}
            </h2>
            <p className="mt-1.5 text-xs text-[#525C65]">
              {lang === 'si'
                ? 'පහත පෝරමය සම්පූර්ණ කර නිල විද්‍යුත් තැපෑල හරහා හෝ WhatsApp මගින් ක්ෂණිකව සම්බන්ධ වන්න.'
                : 'Submit your message directly to our official council email or message us via WhatsApp.'}
            </p>

            {submitted && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>
                  {lang === 'si'
                    ? 'ඔබගේ විද්‍යුත් තැපැල් පණිවිඩය සකස් කරන ලදී. කාර්යාල වේලාවන් තුළ අපි ඔබට ප්‍රතිචාර දක්වන්නෙමු.'
                    : 'Your email client has been opened with your inquiry ready to send.'}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#2E3840] mb-1.5">
                    {lang === 'si' ? 'සම්පූර්ණ නම *' : 'Full Name *'}
                  </label>
                  <input
                    required
                    type="text"
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#EDEFF2] bg-[#F9FAFB] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2E3840] mb-1.5">
                    {lang === 'si' ? 'විද්‍යුත් තැපැල් ලිපිනය *' : 'Email Address *'}
                  </label>
                  <input
                    required
                    type="email"
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#EDEFF2] bg-[#F9FAFB] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1.5">
                  {lang === 'si' ? 'විෂය *' : 'Subject *'}
                </label>
                <input
                  required
                  type="text"
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-[#EDEFF2] bg-[#F9FAFB] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1.5">
                  {lang === 'si' ? 'පණිවිඩය *' : 'Message *'}
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#EDEFF2] bg-[#F9FAFB] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFCD05] px-6 py-3 text-sm font-bold text-[#111518] hover:bg-[#F7B500] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {lang === 'si' ? 'පණිවිඩය යවන්න' : 'Send Message'}
                </button>

                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
