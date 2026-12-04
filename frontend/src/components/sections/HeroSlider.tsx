import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion';
import {
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Landmark,
  ShieldCheck,
  Award,
  BookOpen,
  CreditCard,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { citizenServices } from '../../data/services';
import type { LocalizedText } from '../../types';

interface HeroSlide {
  id: string;
  image: string;
  objectPosition: string;
  eyebrowIcon: React.ComponentType<{ className?: string }>;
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
    eyebrowIcon: Landmark,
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
    eyebrowIcon: ShieldCheck,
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
    eyebrowIcon: Award,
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
    eyebrowIcon: BookOpen,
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

const SWIPE_THRESHOLD_PX = 55;

const contentSlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 36 : -36,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -28 : 28,
  }),
};

export const HeroSlider: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<{
    nextIndex: number;
    dir: 1 | -1;
  } | null>(null);

  const trackX = useMotionValue(0);
  const dragParallaxX = useMotionValue(0);
  const trackAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const pendingResetRef = useRef(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    pointerId: number;
    lockedAxis: 'x' | 'y' | null;
  } | null>(null);

  // Synchronously reset trackX to 0 in the exact same paint frame that activeIndex swaps
  useLayoutEffect(() => {
    if (pendingResetRef.current && transitionTarget === null) {
      pendingResetRef.current = false;
      trackX.jump(0);
    }
  }, [activeIndex, transitionTarget, trackX]);

  useEffect(() => {
    return () => {
      trackAnimRef.current?.stop();
    };
  }, []);

  const startSlideTransition = useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      trackAnimRef.current?.stop();
      animate(dragParallaxX, 0, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });

      setDirection(dir);
      setIsDragging(false);
      setTransitionTarget({ nextIndex, dir });

      const width = sectionRef.current?.clientWidth || window.innerWidth || 1200;
      const targetX = dir === 1 ? -width : width;
      const currentX = trackX.get();
      const remainingRatio = Math.min(1, Math.max(0.25, Math.abs(targetX - currentX) / width));
      const duration = 0.42 + remainingRatio * 0.3;

      let cancelled = false;
      const controls = animate(trackX, targetX, {
        duration,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          if (cancelled) return;
          pendingResetRef.current = true;
          setActiveIndex(nextIndex);
          setTransitionTarget(null);
        },
      });

      const originalStop = controls.stop.bind(controls);
      controls.stop = () => {
        cancelled = true;
        originalStop();
      };
      trackAnimRef.current = controls;
    },
    [trackX, dragParallaxX]
  );

  const displayIndex = transitionTarget ? transitionTarget.nextIndex : activeIndex;

  const goNext = useCallback(() => {
    if (transitionTarget) return;
    const nextIdx = (activeIndex + 1) % HERO_SLIDES.length;
    startSlideTransition(nextIdx, 1);
  }, [activeIndex, transitionTarget, startSlideTransition]);

  const goPrev = useCallback(() => {
    if (transitionTarget) return;
    const prevIdx = (activeIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    startSlideTransition(prevIdx, -1);
  }, [activeIndex, transitionTarget, startSlideTransition]);

  const goToSlide = useCallback(
    (idx: number) => {
      if (transitionTarget || idx === activeIndex) return;
      startSlideTransition(idx, idx > activeIndex ? 1 : -1);
    },
    [activeIndex, transitionTarget, startSlideTransition]
  );

  useEffect(() => {
    if (paused || isDragging || transitionTarget) return;
    const timer = window.setInterval(() => {
      const nextIdx = (activeIndex + 1) % HERO_SLIDES.length;
      startSlideTransition(nextIdx, 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, isDragging, transitionTarget, activeIndex, startSlideTransition]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, input, textarea, select, form, [data-no-drag]')) {
      return;
    }

    // If user grabs mid-transition, cleanly settle onto the incoming slide first
    if (transitionTarget) {
      trackAnimRef.current?.stop();
      pendingResetRef.current = true;
      setActiveIndex(transitionTarget.nextIndex);
      setTransitionTarget(null);
    } else {
      trackAnimRef.current?.stop();
    }

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      pointerId: e.pointerId,
      lockedAxis: null,
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.lockedAxis) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        state.lockedAxis = 'y';
        dragRef.current = null;
        setIsDragging(false);
        animate(trackX, 0, { type: 'spring', stiffness: 320, damping: 32 });
        animate(dragParallaxX, 0, { type: 'spring', stiffness: 320, damping: 32 });
        return;
      }
      if (Math.abs(dx) > 4) {
        state.lockedAxis = 'x';
      }
    }

    if (state.lockedAxis === 'x') {
      const maxWidth = sectionRef.current?.clientWidth || window.innerWidth || 1200;
      const clamped = Math.max(-maxWidth, Math.min(maxWidth, dx));
      trackX.set(clamped);
      dragParallaxX.set(Math.max(-42, Math.min(42, clamped * 0.14)));
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLElement>, cancelled = false) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    dragRef.current = null;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore capture release errors
    }

    if (!cancelled && Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
      const dir: 1 | -1 = dx < 0 ? 1 : -1;
      const nextIdx = (activeIndex + dir + HERO_SLIDES.length) % HERO_SLIDES.length;
      startSlideTransition(nextIdx, dir);
    } else {
      trackAnimRef.current = animate(trackX, 0, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
      animate(dragParallaxX, 0, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  };

  const currentSlide = HERO_SLIDES[displayIndex];
  const slideCount = HERO_SLIDES.length;
  const prevPanelSlide =
    transitionTarget && transitionTarget.dir === -1
      ? HERO_SLIDES[transitionTarget.nextIndex]
      : HERO_SLIDES[(activeIndex - 1 + slideCount) % slideCount];
  const centerPanelSlide = HERO_SLIDES[activeIndex];
  const nextPanelSlide =
    transitionTarget && transitionTarget.dir === 1
      ? HERO_SLIDES[transitionTarget.nextIndex]
      : HERO_SLIDES[(activeIndex + 1) % slideCount];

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
      ref={sectionRef}
      className={`relative w-full min-h-[640px] lg:min-h-[730px] overflow-hidden bg-[#141A1F] text-white flex items-center select-none touch-pan-y ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e, false)}
      onPointerCancel={(e) => finishDrag(e, true)}
    >
      {/* Continuous 3-Panel Seamless Photo Track (Prev | Current | Next) driven by GPU MotionValue */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ x: trackX }}
      >
        {/* Previous Slide Panel (-100%) */}
        <div className="absolute inset-0 -translate-x-full overflow-hidden">
          <img
            src={prevPanelSlide.image}
            alt={pick(prevPanelSlide.location)}
            draggable={false}
            className={`h-full w-full object-cover brightness-[1.06] contrast-[1.04] saturate-[1.08] pointer-events-none ${prevPanelSlide.objectPosition}`}
          />
        </div>

        {/* Current Center Slide Panel (0%) with Gentle Ken Burns Breathing Motion */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            key={`kenburns-${centerPanelSlide.id}`}
            src={centerPanelSlide.image}
            alt={pick(centerPanelSlide.location)}
            draggable={false}
            initial={{ scale: 1 }}
            animate={{ scale: 1.055 }}
            transition={{ duration: 7.5, ease: 'easeOut' }}
            className={`h-full w-full object-cover brightness-[1.06] contrast-[1.04] saturate-[1.08] pointer-events-none ${centerPanelSlide.objectPosition}`}
          />
        </div>

        {/* Next Slide Panel (+100%) */}
        <div className="absolute inset-0 translate-x-full overflow-hidden">
          <img
            src={nextPanelSlide.image}
            alt={pick(nextPanelSlide.location)}
            draggable={false}
            className={`h-full w-full object-cover brightness-[1.06] contrast-[1.04] saturate-[1.08] pointer-events-none ${nextPanelSlide.objectPosition}`}
          />
        </div>
      </motion.div>

      {/* Stationary Light Translucent Gradient Scrims — Never Flicker or Break Continuity */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0F13]/68 via-[#0B0F13]/34 via-[48%] to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F13]/48 via-[#0B0F13]/10 via-[26%] to-transparent" />

      {/* Main Content Container */}
      <div className="site-container relative z-10 pt-14 pb-24 lg:pt-16 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Animated Slide Content */}
          <div className="lg:col-span-8">
            <motion.div
              className="will-change-transform"
              style={{ x: dragParallaxX }}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${currentSlide.id}-${lang}`}
                  custom={direction}
                  variants={contentSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#0B0F13]/38 px-4 py-1.5 text-xs font-bold text-[#FFCD05] ring-1 ring-[#FFCD05]/50 backdrop-blur-md">
                  <currentSlide.eyebrowIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{pick(currentSlide.eyebrow)}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.18] [text-shadow:0_2px_18px_rgba(9,12,14,0.45)] max-w-3xl">
                  {pick(currentSlide.title)}
                </h1>

                {/* Sleek Modern Gold Accent Line */}
                <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#FFCD05] to-[#F7B500]" />

                <p className="mt-4 text-base sm:text-[17px] font-medium text-white/95 leading-relaxed [text-shadow:0_1px_12px_rgba(9,12,14,0.45)] max-w-2xl">
                  {pick(currentSlide.subtitle)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={currentSlide.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFCD05] to-[#F7B500] px-6 py-3.5 text-sm font-extrabold text-[#111518] shadow-lg shadow-[#FFCD05]/30 hover:brightness-105 hover:-translate-y-0.5 transition-all"
                  >
                    <span>{pick(currentSlide.ctaLabel)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/pay-online"
                    className="inline-flex items-center gap-2 rounded-full bg-white/18 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/40 backdrop-blur-md hover:bg-white/28 hover:-translate-y-0.5 transition-all"
                  >
                    <CreditCard className="h-4 w-4 text-[#FFCD05]" />
                    <span>{t('payOnline')}</span>
                  </Link>
                </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Floating Glass Service Search Bar */}
            <div className="mt-8 relative max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-2xl bg-white/95 backdrop-blur-xl p-1.5 shadow-2xl shadow-black/20 ring-1 ring-white/60 focus-within:ring-2 focus-within:ring-[#FFCD05]"
              >
                <Search className="ml-4 h-5 w-5 text-[#687279] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#111518] placeholder:text-[#687279] focus:outline-none select-text"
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
                    className="rounded-full bg-[#0B0F13]/34 px-3.5 py-1.5 text-[11px] font-semibold text-white ring-1 ring-white/28 backdrop-blur-md hover:bg-[#FFCD05] hover:text-[#111518] hover:ring-[#FFCD05] transition-all cursor-pointer"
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

          {/* Right Slide Location Tag & Light Frosted Thumbnail Selector */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-3.5">
            {/* Active Location Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B0F13]/42 px-4 py-2 text-xs font-bold text-white ring-1 ring-white/28 backdrop-blur-md shadow-lg shadow-black/15">
              <MapPin className="h-3.5 w-3.5 text-[#FFCD05]" />
              <span>{pick(currentSlide.location)}</span>
            </div>

            {/* Interactive Slide Thumbnail Cards with Live Gold Progress Bar */}
            <div className="rounded-2xl bg-[#0B0F13]/42 backdrop-blur-xl p-2.5 ring-1 ring-white/25 shadow-xl shadow-black/20 w-full max-w-sm">
              <div className="grid grid-cols-4 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === displayIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={pick(slide.location)}
                      className={`group relative overflow-hidden rounded-xl aspect-[16/11] transition-all cursor-pointer ${
                        isActive
                          ? 'ring-2 ring-[#FFCD05] shadow-md shadow-[#FFCD05]/25 scale-[1.04]'
                          : 'opacity-80 hover:opacity-100 ring-1 ring-white/25'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={pick(slide.location)}
                        draggable={false}
                        className="h-full w-full object-cover brightness-[1.04]"
                      />
                      {isActive && (
                        <motion.div
                          key={`progress-${displayIndex}-${paused}-${isDragging}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: paused || isDragging ? 0 : 1 }}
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
                <span className="text-[11px] font-bold text-white/90 tabular-nums">
                  0{displayIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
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
