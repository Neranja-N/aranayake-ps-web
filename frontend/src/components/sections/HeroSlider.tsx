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
    id: 'bathalegala',
    image: '/assets/images/attraction-bathalegala.jpg',
    location: { si: 'බතලේගල • අරණායක', en: 'Bathalegala • Aranayake', ta: 'பத்தலேகல • அரநாயக்க' },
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
    id: 'asupini-ella',
    image: '/assets/images/attraction-asupini-ella.jpg',
    location: { si: 'අසුපිනි ඇල්ල • අරණායක', en: 'Asupini Ella • Aranayake', ta: 'அசுபினி அருவி • அரநாயக்க' },
    eyebrow: {
      si: '24×7 e-Local Government මාර්ගගත පහසුකම',
      en: '24×7 e-Local Government Digital Payments',
      ta: '24×7 இணையவழி உள்ளூராட்சி கட்டண சேவை',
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
    id: 'devanagala',
    image: '/assets/images/attraction-devanagala.jpg',
    location: { si: 'දෙවනගල • ඓතිහාසික උරුමය', en: 'Devanagala • Historic Heritage', ta: 'தேவனகல • வரலாற்றுத் தளம்' },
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
    id: 'uthuwankanda',
    image: '/assets/images/hero-uthuwankanda.jpg',
    location: { si: 'අරණායක කඳුකරය • කෑගල්ල', en: 'Aranayake Highlands • Kegalle', ta: 'அரநாயக்க மலைநாடு • கேகாலை' },
    eyebrow: {
      si: 'තිරසාර සංවර්ධනය සහ සංචාරක උරුමය',
      en: 'Sustainable Development & Eco-Heritage',
      ta: 'நிலையான அபிவிருத்தி & சுற்றுலா பாரம்பரியம்',
    },
    title: {
      si: 'සොබාදහම රකින හරිත අරණායක හෙට දවසක්',
      en: 'Building a Greener, Thriving Aranayake Together',
      ta: 'பசுமையான மற்றும் வளமான அரநாயக்கவை உருவாக்குவோம்',
    },
    subtitle: {
      si: 'වර්ග කිලෝමීටර් 118.84ක සුන්දර කඳුකරය, පූජනීය විහාරස්ථාන සහ පාරිසරික උරුමයන් සුරකිමින් නවීන යටිතල පහසුකම් ගොඩනගන්නෙමු.',
      en: 'Preserving 118.84 sq. km of misty mountains, waterfalls, and sacred heritage while expanding modern rural roads and clean townships.',
      ta: '118.84 ச.கி.மீ இயற்கை அழகையும் பாரம்பரியத்தையும் பாதுகாத்து நவீன உட்கட்டமைப்பை மேம்படுத்துகிறோம்.',
    },
    ctaLabel: { si: 'සංචාරක ස්ථාන නරඹන්න', en: 'Discover Aranayake', ta: 'சுற்றுலா தலங்கள்' },
    ctaTo: '/attractions',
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
      className="relative w-full min-h-[640px] lg:min-h-[730px] overflow-hidden bg-[#090C0E] text-white flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Bleed Animated Ken Burns Photography Layer (Vivid & Clear) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: 'easeInOut' },
            scale: { duration: 7.5, ease: 'easeOut' },
          }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.image}
            alt={pick(currentSlide.location)}
            className="h-full w-full object-cover object-center"
          />
          {/* Clean directional contrast scrim — preserves vivid photo clarity on right & top */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090C0E]/90 via-[#090C0E]/55 to-[#090C0E]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090C0E]/85 via-transparent to-[#090C0E]/20" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="site-container relative z-10 pt-14 pb-28 lg:pt-16 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Animated Slide Content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentSlide.id}-${lang}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-xs font-bold text-[#FFCD05] ring-1 ring-[#FFCD05]/45 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{pick(currentSlide.eyebrow)}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.16] drop-shadow-sm max-w-3xl">
                  {pick(currentSlide.title)}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed max-w-2xl drop-shadow-xs">
                  {pick(currentSlide.subtitle)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={currentSlide.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFCD05] px-6 py-3.5 text-sm font-extrabold text-[#111518] shadow-lg shadow-[#FFCD05]/25 hover:bg-[#F7B500] hover:scale-[1.02] transition-all"
                  >
                    <span>{pick(currentSlide.ctaLabel)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/pay-online"
                    className="inline-flex items-center gap-2 rounded-full bg-white/12 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/30 backdrop-blur-md hover:bg-white/22 transition-all"
                  >
                    <CreditCard className="h-4 w-4 text-[#FFCD05]" />
                    <span>{t('payOnline')}</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Floating Glass Service Search Bar */}
            <div className="mt-9 relative max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-2xl bg-white/95 backdrop-blur-md p-1.5 shadow-2xl shadow-black/35 ring-1 ring-white/40 focus-within:ring-2 focus-within:ring-[#FFCD05]"
              >
                <Search className="ml-4 h-5 w-5 text-[#687279] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#111518] placeholder:text-[#687279] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#111518] px-5 py-3 text-xs sm:text-sm font-bold text-[#FFCD05] hover:bg-[#20282E] transition-colors cursor-pointer"
                >
                  {t('searchButton')}
                </button>
              </form>

              {/* Quick Service Filter Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {quickTags.map((tag) => (
                  <button
                    key={tag.q}
                    type="button"
                    onClick={() => navigate(`/services?q=${encodeURIComponent(tag.q)}`)}
                    className="rounded-full bg-black/35 px-3 py-1 text-[11px] font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur-md hover:bg-[#FFCD05] hover:text-[#111518] hover:ring-[#FFCD05] transition-all cursor-pointer"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              {/* Autocomplete Results */}
              {searchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-[62px] z-40 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-[#E6EAEF]">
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

          {/* Right Slide Location Tag & Interactive Thumbnail Selector */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4">
            {/* Active Location Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-black/45 px-4 py-2 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#FFCD05]" />
              <span>{pick(currentSlide.location)}</span>
            </div>

            {/* Interactive Slide Thumbnail Cards with Live Gold Progress Bar */}
            <div className="glass-dark rounded-2xl p-2.5 ring-1 ring-white/15 w-full max-w-sm">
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
                          ? 'ring-2 ring-[#FFCD05] scale-[1.03]'
                          : 'opacity-65 hover:opacity-100 ring-1 ring-white/15'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={pick(slide.location)}
                        className="h-full w-full object-cover"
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
                <span className="text-[11px] font-bold text-white/75 tabular-nums">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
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
