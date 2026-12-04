import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  CreditCard,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { citizenServices } from '../../data/services';
import type { LocalizedText } from '../../types';

interface HeroSlide {
  id: string;
  image: string;
  objectPosition: string;
  location: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  ctaLabel: LocalizedText;
  ctaTo: string;
}

const SLIDE_DURATION_MS = 6500;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'sabha-building',
    image: '/assets/images/hero-sabha-building.jpg',
    objectPosition: 'object-[center_45%]',
    location: {
      si: 'අරණායක ප්‍රාදේශීය සභා ප්‍රධාන කාර්යාලය',
      en: 'Aranayake Pradeshiya Sabha Head Office',
      ta: 'அரநாயக்க பிரதேச சபை தலைமையகம்',
    },
    eyebrow: {
      si: 'සබරගමුව පළාත • නිල ඩිජිටල් පුරවැසි ද්වාරය',
      en: 'Sabaragamuwa Province • Official Civic Portal',
      ta: 'சபரகமுவ மாகாணம் • உத்தியோகபூர்வ இணையதளம்',
    },
    title: {
      si: 'ගුණාත්මක සේවාවක් තුළින් අභිමානවත් බල ප්‍රදේශයක්',
      en: 'A Proud Local Authority Through Quality Service',
      ta: 'தரமான சேவையின் ஊடாக பெருமைமிகு பிரதேசம்',
    },
    subtitle: {
      si: 'අරණායක ප්‍රාදේශීය සභාවේ සියලුම පුරවැසි සේවා, බලපත්‍ර අයදුම්පත්, මාර්ගගත ගෙවීම් සහ නවතම නිවේදන සඳහා වේගවත් හා විනිවිදභාවයෙන් යුත් ඩිජිටල් ප්‍රවේශය.',
      en: 'Fast, secure, and transparent digital access to citizen services, building approvals, official PDF forms, and 24×7 online payments.',
      ta: 'பொதுமக்கள் சேவைகள், அனுமதிப்பத்திரங்கள், 24×7 இணையவழி கட்டணங்கள் மற்றும் அறிவிப்புகளுக்கான விரைவான டிஜிட்டல் தளம்.',
    },
    ctaLabel: { si: 'සේවාවන් ගවේෂණය කරන්න', en: 'Explore Citizen Services', ta: 'சேவைகளைக் காண்க' },
    ctaTo: '/services',
  },
  {
    id: 'front-office',
    image: '/assets/images/hero-front-office.jpg',
    objectPosition: 'object-[center_48%]',
    location: {
      si: '5S පෙරමුණු කාර්යාලය • පුරවැසි සේවා කවුන්ටරය',
      en: '5S Front Office • Citizen Service Counter',
      ta: '5S முன் அலுவலகம் • மக்கள் சேவைப் பிரிவு',
    },
    eyebrow: {
      si: '5S සුහදශීලී පෙරමුණු කාර්යාලය සහ 24×7 eLG ගෙවීම්',
      en: '5S Citizen Front Office & 24×7 eLG Payments',
      ta: '5S மக்கள் சேவைப் பிரிவு & 24×7 eLG கட்டணம்',
    },
    title: {
      si: 'කාර්යාලයට නොපැමිණ ඕනෑම වේලාවක මාර්ගගතව ගෙවන්න',
      en: 'Pay Assessment Taxes & Bookings Online Anytime',
      ta: 'வரிப்பணம் மற்றும் முன்பதிவுகளை இணையவழியில் செலுத்துங்கள்',
    },
    subtitle: {
      si: 'වරිපනම් බදු, කඩ කුලී, ආදාහනාගාර, ක්‍රීඩා පිටි සහ ගලි බව්සර් වෙන් කිරීම් රජයේ ආරක්ෂිත eLG පද්ධතිය හරහා ක්ෂණිකව සිදු කරන්න.',
      en: 'Settle property rates, shop rentals, crematorium slots, and municipal bookings securely 24×7 through the official eLG gateway.',
      ta: 'மதிப்பீட்டு வரி, கடை வாடகை மற்றும் முன்பதிவுகளை பாதுகாப்பான eLG தளம் மூலம் 24×7 செலுத்துங்கள்.',
    },
    ctaLabel: { si: 'මාර්ගගත ගෙවීම් වෙත', en: 'Go to Online Payments', ta: 'இணையவழி கட்டணம்' },
    ctaTo: '/pay-online',
  },
  {
    id: 'staff-office',
    image: '/assets/images/hero-staff-office.jpg',
    objectPosition: 'object-[center_40%]',
    location: {
      si: 'පරිපාලන සහ සංවර්ධන අංශය • අරණායක',
      en: 'Administrative & Development Office • Aranayake',
      ta: 'நிருவாக மற்றும் அபிவிருத்தி பிரிவு • அரநாயக்க',
    },
    eyebrow: {
      si: 'විනිවිදභාවය සහ පළාත් ප්‍රථම ස්ථාන විශිෂ්ටත්වය',
      en: 'Transparent Governance & Award-Winning Service',
      ta: 'வெளிப்படையான நிருவாகம் & விருது பெற்ற சேவை',
    },
    title: {
      si: 'විනිවිද පෙනෙන පාලනය සහ තොරතුරු දැනගැනීමේ අයිතිය',
      en: 'Open Local Governance & Right to Information',
      ta: 'வெளிப்படையான ஆட்சி மற்றும் தகவல் அறியும் உரிமை',
    },
    subtitle: {
      si: 'සබරගමුව පළාතේ හොඳම ලේඛනාගාරය සහ තොග ගබඩාව ලෙස ප්‍රථම ස්ථානය දිනාගත් අරණායක ප්‍රාදේශීය සභාවේ වාර්තා, අණපනත් සහ RTI සේවා වෙත පිවිසෙන්න.',
      en: 'Access council reports, statutory Acts, and official Right to Information (RTI-01) officers from Sabaragamuwa’s 1st-place Archives & Stores winner.',
      ta: 'சபரகமுவ மாகாணத்தின் சிறந்த ஆவணக் காப்பகம் மற்றும் களஞ்சியசாலை விருது பெற்ற சபையின் அறிக்கைகள் மற்றும் RTI சேவைகள்.',
    },
    ctaLabel: { si: 'තොරතුරු අයිතිය (RTI)', en: 'Access RTI & Records', ta: 'RTI & ஆவணங்கள்' },
    ctaTo: '/rti',
  },
  {
    id: 'public-library',
    image: '/assets/images/hero-public-library.jpg',
    objectPosition: 'object-[center_45%]',
    location: {
      si: 'අරණායක මහජන පුස්තකාලය සහ විද්‍යුත් පුස්තකාලය',
      en: 'Aranayake Public Library & E-Library',
      ta: 'அரநாயக்க பொது நூலகம் & மின் நூலகம்',
    },
    eyebrow: {
      si: 'මහජන පුස්තකාලය, විද්‍යුත් පුස්තකාලය සහ ප්‍රජා සේවා',
      en: 'Public Library, E-Library & Community Services',
      ta: 'பொது நூலகம், மின் நூலகம் & சமூக சேவைகள்',
    },
    title: {
      si: 'දැනුමෙන් පොහොසත් ප්‍රජාවක් සහ කාර්යක්ෂම නිල සේවා',
      en: 'Empowering Knowledge Through Public & E-Library Services',
      ta: 'பொது மற்றும் மின் நூலக சேவைகளால் அறிவுசார் சமூகம்',
    },
    subtitle: {
      si: 'ළමා අංශය, බැහැර දෙන අංශය, විමර්ශන සහ විද්‍යුත් පුස්තකාල පහසුකම් සමඟ අරණායක ප්‍රාදේශීය සභාවේ සියලු නිල අයදුම්පත් පහසුවෙන් ලබාගන්න.',
      en: 'Discover our modern Lending, Children, Reference, and E-Library facilities alongside instant access to all official application forms.',
      ta: 'சிறுவர் பிரிவு, இரவல் பிரிவு மற்றும் மின் நூலக வசதிகளுடன் சபையின் அனைத்து உத்தியோகபூர்வ விண்ணப்பப் படிவங்களையும் பெறுங்கள்.',
    },
    ctaLabel: { si: 'නිල අයදුම්පත් බාගත කරන්න', en: 'Download Official Forms', ta: 'படிவங்களைப் பதிவிறக்கவும்' },
    ctaTo: '/downloads',
  },
];

export const HeroSlider: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return citizenServices
      .filter(
        (s) =>
          s.title.si.toLowerCase().includes(q) ||
          s.title.en.toLowerCase().includes(q) ||
          s.title.ta.toLowerCase().includes(q) ||
          s.summary.si.toLowerCase().includes(q) ||
          s.summary.en.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/services');
    }
  };

  const quickTags = [
    { label: lang === 'si' ? 'වරිපනම්' : lang === 'ta' ? 'வரிப்பணம்' : 'Assessment Tax', q: 'වරිපනම්' },
    { label: lang === 'si' ? 'වෙළඳ බලපත්‍ර' : lang === 'ta' ? 'வர்த்தக அனுமதி' : 'Trade License', q: 'වෙළෙඳ බලපත්‍ර' },
    { label: lang === 'si' ? 'ගොඩනැගිලි සැලසුම්' : lang === 'ta' ? 'கட்டிடத் திட்டம்' : 'Building Plan', q: 'ගොඩනැගිලි' },
    { label: lang === 'si' ? 'ආදාහනාගාර' : lang === 'ta' ? 'தகனசாலை' : 'Crematorium', q: 'ආදාහනාගාර' },
  ];

  return (
    <section
      className="relative w-full min-h-[640px] lg:min-h-[730px] overflow-hidden bg-[#FDFBF7] text-[#111518] flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Bleed Bright Daylight Ken Burns Photography Layer */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.85, ease: 'easeInOut' },
            scale: { duration: 7.5, ease: 'easeOut' },
          }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.image}
            alt={pick(currentSlide.location)}
            className={`h-full w-full object-cover brightness-[1.04] contrast-[1.02] saturate-[1.06] ${currentSlide.objectPosition}`}
          />
          {/* Luminous sunlit ivory veil on left for effortless readability — right side stays 100% vivid & bright */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/96 via-[#FFFDF8]/84 via-[46%] to-[#FFFFFF]/5" />
          {/* Gentle mobile veil & seamless bright bottom feather into Quick-Access cards */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/70 via-[#FFFFFF]/25 to-[#F9FAFB]/95 lg:bg-gradient-to-t lg:from-[#F9FAFB] lg:via-[#FFFFFF]/25 lg:via-[18%] lg:to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Warm Sunlit Gold Accent Glow (Top-Left) */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#FFCD05]/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="site-container relative z-10 pt-14 pb-24 lg:pt-16 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Animated Modern Editorial Content */}
          <div className="lg:col-span-7 xl:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentSlide.id}-${lang}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/92 px-4 py-1.5 text-xs font-bold text-[#714508] ring-1 ring-[#FFCD05]/75 shadow-sm shadow-[#714508]/8 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D99B00]" />
                  <span>{pick(currentSlide.eyebrow)}</span>
                </div>

                <h1 className="font-hero-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.02em] text-[#111518] leading-[1.15] max-w-3xl">
                  {pick(currentSlide.title)}
                </h1>

                {/* Sleek Modern Gold Accent Line */}
                <div className="mt-4 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#FFCD05] via-[#F7B500] to-[#714508]" />

                <p className="mt-4 text-base sm:text-[17px] font-medium text-[#2E3840] leading-relaxed max-w-2xl">
                  {pick(currentSlide.subtitle)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={currentSlide.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFCD05] to-[#F7B500] px-6 py-3.5 text-sm font-extrabold text-[#111518] shadow-lg shadow-[#FFCD05]/35 hover:brightness-105 hover:-translate-y-0.5 transition-all"
                  >
                    <span>{pick(currentSlide.ctaLabel)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/pay-online"
                    className="inline-flex items-center gap-2 rounded-full bg-white/92 px-6 py-3.5 text-sm font-bold text-[#714508] ring-1 ring-[#E8DACB] shadow-md shadow-slate-900/6 backdrop-blur-md hover:bg-[#FDF8EE] hover:ring-[#FFCD05] hover:-translate-y-0.5 transition-all"
                  >
                    <CreditCard className="h-4 w-4 text-[#D99B00]" />
                    <span>{t('payOnline')}</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bright Floating Glass Service Search Bar */}
            <div className="mt-8 relative max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-2xl bg-white/96 backdrop-blur-xl p-1.5 shadow-xl shadow-[#714508]/10 ring-1 ring-[#E8DACB] focus-within:ring-2 focus-within:ring-[#FFCD05]"
              >
                <Search className="ml-4 h-5 w-5 text-[#714508]/75 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#111518] placeholder:text-[#687279] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#714508] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#5A3706] transition-colors cursor-pointer"
                >
                  {t('searchButton')}
                </button>
              </form>

              {/* Bright Quick Service Filter Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {quickTags.map((tag) => (
                  <button
                    key={tag.q}
                    type="button"
                    onClick={() => navigate(`/services?q=${encodeURIComponent(tag.q)}`)}
                    className="rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-bold text-[#482C04] ring-1 ring-[#E8DACB] shadow-xs backdrop-blur-md hover:bg-[#FFCD05] hover:text-[#111518] hover:ring-[#FFCD05] transition-all cursor-pointer"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              {/* Autocomplete Results */}
              {searchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-[62px] z-40 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-[#E8DACB]">
                  {searchMatches.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services?q=${encodeURIComponent(pick(svc.title))}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-[#111518] hover:bg-[#FDF8EE] border-b border-[#E6EAEF] last:border-0"
                    >
                      <div>
                        <div className="font-bold text-[#111518]">{pick(svc.title)}</div>
                        <div className="text-xs text-[#525C65] line-clamp-1">{pick(svc.summary)}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#714508] shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Slide Location Tag & Bright Frosted-Glass Thumbnail Selector */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start lg:items-end justify-end gap-3.5">
            {/* Active Location Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/92 pl-2 pr-4 py-1.5 text-xs font-bold text-[#111518] ring-1 ring-white shadow-lg shadow-slate-900/10 backdrop-blur-xl">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span>{pick(currentSlide.location)}</span>
            </div>

            {/* Bright Frosted-Glass Slide Thumbnail Dock with Live Gold Progress Bar */}
            <div className="rounded-2xl bg-white/88 backdrop-blur-xl p-2.5 ring-1 ring-white shadow-2xl shadow-slate-900/12 w-full max-w-sm">
              <div className="grid grid-cols-4 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={pick(slide.location)}
                      className={`group relative overflow-hidden rounded-xl aspect-[16/11] transition-all cursor-pointer ${
                        isActive
                          ? 'ring-2 ring-[#FFCD05] shadow-md shadow-[#FFCD05]/30 scale-[1.04]'
                          : 'opacity-80 hover:opacity-100 ring-1 ring-[#E8DACB]'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={pick(slide.location)}
                        className="h-full w-full object-cover brightness-[1.03]"
                      />
                      {isActive && (
                        <motion.div
                          key={`progress-${activeIndex}-${paused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: paused ? 0 : 1 }}
                          transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                          style={{ transformOrigin: '0% 50%' }}
                          className="absolute inset-x-0 bottom-0 h-1 bg-[#FFCD05]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="text-[11px] font-extrabold text-[#714508] tabular-nums tracking-wide">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF8EE] text-[#714508] ring-1 ring-[#E8DACB] hover:bg-[#FFCD05] hover:text-[#111518] hover:ring-[#FFCD05] transition-colors cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF8EE] text-[#714508] ring-1 ring-[#E8DACB] hover:bg-[#FFCD05] hover:text-[#111518] hover:ring-[#FFCD05] transition-colors cursor-pointer"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
