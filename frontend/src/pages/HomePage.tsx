import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Coins,
  HardHat,
  Building2,
  Calculator,
  Calendar,
  Award,
  Compass,
  CheckCircle2,
  Phone,
  Mail,
  GraduationCap,
  Images,
  Youtube,
  Landmark,
  MapPin,
  Layers,
  Trophy,
} from 'lucide-react';
import {
  PayOnlineIcon,
  CitizenServicesIcon,
  FormsDownloadIcon,
  RtiTransparencyIcon,
  ContactOfficeIcon,
} from '../components/ui/QuickAccessIcons';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { divisions } from '../data/divisions';
import { governanceData } from '../data/governance';
import { attractions } from '../data/attractions';
import { fetchPublicNews } from '../services/newsApi';
import type { NewsPost } from '../types';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { HeroSlider } from '../components/sections/HeroSlider';
import { Reveal, StaggerContainer, StaggerItem } from '../components/ui/MotionPrimitives';

const DIVISION_ICONS = {
  droplets: Droplets,
  coins: Coins,
  'hard-hat': HardHat,
  building: Building2,
  calculator: Calculator,
};

export const HomePage: React.FC = () => {
  const { t, pick, pickNewsField, lang } = useLanguage();
  const [latestNews, setLatestNews] = useState<NewsPost[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [mandateTab, setMandateTab] = useState<'vision' | 'mission' | 'awards'>('vision');

  useEffect(() => {
    let active = true;
    fetchPublicNews({ limit: 4 })
      .then((res) => {
        if (active) setLatestNews(res.items);
      })
      .finally(() => {
        if (active) setLoadingNews(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Unified creative frosted-glass design with custom duotone Gold & Bronze SVG icons across ALL 5 cards
  const quickActions = [
    {
      to: '/pay-online',
      icon: PayOnlineIcon,
      title: { si: 'මාර්ගගත ගෙවීම්', en: 'Pay Online (24×7)', ta: 'இணையவழி கட்டணம்' },
      desc: { si: 'වරිපනම්, කඩ කුලී හා වෙන් කිරීම්', en: 'Rates, shop rent & bookings', ta: 'வரிப்பணம் & கடை வாடகை' },
    },
    {
      to: '/services',
      icon: CitizenServicesIcon,
      title: { si: 'පුරවැසි සේවා', en: 'Citizen Services', ta: 'பொதுமக்கள் சேவைகள்' },
      desc: { si: 'බලපත්‍ර, සැලසුම් අනුමැති සහ ගාස්තු', en: 'Licenses, building plans & fees', ta: 'அனுமதிப்பத்திரங்கள் & வரிகள்' },
    },
    {
      to: '/downloads',
      icon: FormsDownloadIcon,
      title: { si: 'අයදුම්පත්‍ර (PDF)', en: 'Official Forms', ta: 'விண்ணப்பங்கள் (PDF)' },
      desc: { si: 'නිල PDF අයදුම්පත් සහ වාර්තා', en: 'Official PDF forms & reports', ta: 'அதிகாரப்பூர்வ PDF படிவங்கள்' },
    },
    {
      to: '/rti',
      icon: RtiTransparencyIcon,
      title: { si: 'තොරතුරු අයිතිය', en: 'Right to Information', ta: 'தகவல் அறியும் உரிமை' },
      desc: { si: 'RTI 01 පෝරමය හා නිලධාරීන්', en: 'RTI-01 form & officers', ta: 'RTI-01 படிவம் & அதிகாரிகள்' },
    },
    {
      to: '/contact',
      icon: ContactOfficeIcon,
      title: { si: 'අප අමතන්න', en: 'Contact Office', ta: 'எம்மைத் தொடர்பு' },
      desc: { si: 'දිප්පිටිය කාර්යාලය — 035 2258075', en: 'Dippitiya office & hotline', ta: 'திப்பிட்டிய அலுவலகம்' },
    },
  ];

  const stats: Array<{
    icon: React.ComponentType<{ className?: string }>;
    value: string;
    unit?: string;
    label: { si: string; en: string; ta: string };
  }> = [
    {
      icon: Landmark,
      value: '1988',
      label: { si: 'ස්ථාපිත වර්ෂය', en: 'Established Year', ta: 'நிறுவப்பட்ட ஆண்டு' },
    },
    {
      icon: MapPin,
      value: '118.84',
      unit: 'km²',
      label: { si: 'බල ප්‍රදේශය', en: 'Jurisdiction Area', ta: 'அதிகாரப் பரப்பளவு' },
    },
    {
      icon: Layers,
      value: '05',
      label: { si: 'ප්‍රධාන අංශ', en: 'Core Divisions', ta: 'முக்கிய பிரிவுகள்' },
    },
    {
      icon: Trophy,
      value: '10+',
      label: { si: 'පළාත් හා ජාතික සම්මාන', en: 'Provincial & National Awards', ta: 'மாகாண & தேசிய விருதுகள்' },
    },
  ];

  const featuredNews = latestNews[0];
  const secondaryNews = latestNews.slice(1, 4);

  return (
    <div className="overflow-x-clip">
      {/* 1. FULL-BLEED ANIMATED CINEMATIC HERO SLIDER */}
      <HeroSlider />

      {/* 2. UNIFIED CREATIVE FROSTED-GLASS QUICK-ACCESS CARDS (ALL 5 SAME DESIGN, DUOTONE ICONS) */}
      <section className="site-container -mt-14 relative z-20">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 items-stretch">
          {quickActions.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.to} className="flex">
                <Link
                  to={card.to}
                  className="group relative flex w-full min-h-[178px] flex-col justify-between overflow-hidden rounded-3xl bg-white/92 backdrop-blur-xl p-5 shadow-xl shadow-slate-900/10 ring-1 ring-[#E8DACB] hover:-translate-y-2 hover:bg-gradient-to-br hover:from-white hover:via-[#FDFCFB] hover:to-[#FDF8EE] hover:ring-[#FFCD05] hover:shadow-2xl hover:shadow-[#714508]/12 transition-all duration-300"
                >
                  {/* Decorative Soft Gold Corner Glow + Subtle Geometric Ring */}
                  <div
                    className="pointer-events-none absolute -right-7 -top-7 h-24 w-24 rounded-full bg-[#FFCD05]/12 ring-1 ring-[#FFCD05]/25 transition-transform duration-500 group-hover:scale-125 group-hover:bg-[#FFCD05]/22"
                    aria-hidden="true"
                  />

                  {/* Top Icon Medallion + Animated Circular Arrow */}
                  <div className="relative flex items-start justify-between gap-2">
                    <div className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FDF8EE] to-[#F8EBD2] ring-1 ring-[#FFCD05]/55 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-md group-hover:shadow-[#FFCD05]/30">
                      <Icon className="h-8 w-8" />
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FDF8EE] text-[#714508] ring-1 ring-[#E8DACB] transition-all duration-300 group-hover:bg-[#FFCD05] group-hover:text-[#111518] group-hover:ring-[#FFCD05] group-hover:rotate-12">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Clean Aligned Title & Description */}
                  <div className="relative mt-4">
                    <h2 className="text-[15px] font-extrabold leading-snug text-[#111518] group-hover:text-[#714508] transition-colors">
                      {pick(card.title)}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#525C65] line-clamp-2">
                      {pick(card.desc)}
                    </p>
                  </div>

                  {/* Smooth Bottom Gold Accent Bar Reveal */}
                  <div className="absolute inset-x-5 bottom-0 h-1 rounded-t-full bg-gradient-to-r from-[#714508] via-[#FFCD05] to-[#F7B500] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* 3. FIVE COUNCIL DIVISIONS (STRICT BRAND PALETTE: GOLD / BRONZE / CHARCOAL) */}
      <section className="bg-[#F8FAFC] bg-civic-grid pt-20 pb-20 lg:pt-24 lg:pb-24 border-b border-[#E6EAEF]">
        <div className="site-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#714508]">
                  {t('siteName')}
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111518]">
                  {t('divisionsTitle')}
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#525C65]">
                  {t('divisionsSubtitle')}
                </p>
              </div>
              <Link
                to="/divisions"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#714508] hover:text-[#482C04]"
              >
                {t('viewAll')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
            {divisions.map((div, index) => {
              const Icon = DIVISION_ICONS[div.icon];
              return (
                <StaggerItem key={div.id} className="flex">
                  <Link
                    to={`/divisions#${div.slug}`}
                    className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-7 shadow-xs ring-1 ring-[#E6EAEF] hover:-translate-y-1.5 hover:ring-[#FFCD05] hover:shadow-xl transition-all duration-300"
                  >
                    {/* Strict Brand Gold-Bronze Top Accent Bar */}
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#714508] via-[#FFCD05] to-[#F7B500] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div>
                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/50 group-hover:bg-[#FFCD05] group-hover:text-[#111518] group-hover:ring-[#FFCD05] transition-all duration-300">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-3xl font-black text-[#ECEFF3] group-hover:text-[#FFCD05]/60 transition-colors tabular-nums">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 text-lg font-extrabold text-[#111518] group-hover:text-[#714508] transition-colors">
                        {pick(div.name)}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#525C65] leading-relaxed">
                        {pick(div.shortDesc)}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#F2F4F7] inline-flex items-center gap-1.5 text-xs font-extrabold text-[#714508]">
                      <span>{t('readMore')}</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}

            {/* Highlighted Charcoal + Gold Bento Card: Official PDFs & Forms */}
            <StaggerItem className="flex">
              <Link
                to="/downloads"
                className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#111518] p-7 text-white shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#FFCD05]/20 blur-2xl group-hover:bg-[#FFCD05]/35 transition-colors"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FFCD05] text-[#111518]">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-extrabold text-white">
                    {lang === 'si'
                      ? 'නිල අයදුම්පත්‍ර සහ ලේඛන (PDF)'
                      : lang === 'ta'
                      ? 'அதிகாரப்பூர்வ PDF படிவங்கள்'
                      : 'Official Forms & Public Records'}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                    {lang === 'si'
                      ? 'වෙළඳ බලපත්‍ර, RTI-01, ගොඩනැගිලි, ආදාහනාගාර ඇතුළු සියලු නිල PDF අයදුම්පත් ක්ෂණිකව බාගත කරන්න.'
                      : 'Access verified Sinhala PDF applications, council financial reports, and governing local authority Acts.'}
                  </p>
                </div>
                <div className="relative mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-2 text-xs font-extrabold text-[#FFCD05]">
                  <span>{t('downloadPdf')}</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 4. EXECUTIVE LEADERSHIP SHOWCASE (SECRETARY & CHAIRPERSON) */}
      <section className="relative bg-heritage-wash py-20 lg:py-24 border-b border-[#E8DACB] overflow-hidden">
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#FFCD05]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="site-container relative space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/60 shadow-2xs">
                  <Award className="h-3.5 w-3.5" />
                  {lang === 'si'
                    ? 'ප්‍රාදේශීය සභා විධායක නායකත්වය'
                    : lang === 'ta'
                    ? 'பிரதேச சபை தலைமைத்துவம்'
                    : 'Council Executive Leadership'}
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111518]">
                  {lang === 'si'
                    ? 'ප්‍රාදේශීය සභා ලේකම් සහ සභාපති තොරතුරු'
                    : lang === 'ta'
                    ? 'செயலாளர் மற்றும் தவிசாளர் விபரங்கள்'
                    : 'Secretary & Chairperson Profiles'}
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#525C65]">
                  {lang === 'si'
                    ? 'අරණායක ප්‍රාදේශීය සභාවේ පරිපාලන සහ මහජන සේවා කටයුතු මෙහෙයවන ප්‍රධාන නිලධාරීන්.'
                    : 'Executive leadership guiding transparent administration, financial integrity, and public service across Aranayake.'}
                </p>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#111518] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#714508] transition-colors shrink-0 self-start lg:self-auto"
              >
                <span>{t('navAbout')}</span>
                <ArrowRight className="h-4 w-4 text-[#FFCD05]" />
              </Link>
            </div>
          </Reveal>

          {/* Two Equal-Height Executive Profile Cards */}
          <StaggerContainer className="grid grid-cols-1 gap-7 lg:grid-cols-2 items-stretch">
            {governanceData.leaders.map((leader) => (
              <StaggerItem key={leader.id} className="flex">
                <div
                  className={`group relative flex flex-col sm:flex-row w-full overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all duration-300 ring-1 ${
                    leader.featured ? 'ring-[#FFCD05]' : 'ring-[#E8DACB] hover:ring-[#FFCD05]'
                  }`}
                >
                  <div
                    className={`h-1.5 sm:h-auto sm:w-2 shrink-0 ${
                      leader.featured
                        ? 'bg-gradient-to-b from-[#FFCD05] via-[#F7B500] to-[#714508]'
                        : 'bg-gradient-to-b from-[#2E3840] to-[#111518]'
                    }`}
                  />

                  <div className="sm:w-56 md:w-60 shrink-0 bg-[#F4F6F8] p-5 flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-[#F0EAE2]">
                    <div className="relative h-48 w-44 sm:h-56 sm:w-full overflow-hidden rounded-2xl ring-2 ring-[#FFCD05]/60 shadow-md bg-white">
                      <img
                        src={leader.image}
                        alt={pick(leader.name)}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#FDF8EE] px-3 py-1 text-[11px] font-bold text-[#714508] ring-1 ring-[#FFCD05]/40 text-center">
                      {pick(leader.appointed)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide ${
                          leader.featured
                            ? 'bg-[#FFCD05] text-[#111518]'
                            : 'bg-[#111518] text-[#FFCD05]'
                        }`}
                      >
                        {pick(leader.role)}
                      </span>

                      <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#111518] leading-snug">
                        {pick(leader.name)}
                      </h3>

                      <p className="mt-3 text-sm text-[#525C65] leading-relaxed">
                        {pick(leader.note)}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {leader.credentials.map((cred, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#FDF8EE] px-2.5 py-1 text-[11px] font-bold text-[#482C04] ring-1 ring-[#FFCD05]/40"
                          >
                            <GraduationCap className="h-3 w-3 text-[#714508]" />
                            {pick(cred)}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F0EAE2] flex flex-wrap items-center gap-4 text-xs font-bold text-[#2E3840] tabular-nums">
                      <a
                        href={siteConfig.phoneHref}
                        className="inline-flex items-center gap-1.5 hover:text-[#714508] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#714508]" />
                        {leader.phone}
                      </a>
                      <a
                        href={`mailto:${leader.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#714508] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#714508]" />
                        {leader.email}
                      </a>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Interactive Vision / Mission / Awards Switcher Strip */}
          <Reveal>
            <div className="rounded-3xl bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-sm ring-1 ring-[#E8DACB]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EAE2] pb-4 mb-5">
                <div className="inline-flex rounded-full bg-[#F8FAFC] p-1 ring-1 ring-[#E6EAEF]">
                  {(
                    [
                      { id: 'vision', label: t('visionLabel') },
                      { id: 'mission', label: t('missionLabel') },
                      {
                        id: 'awards',
                        label: lang === 'si' ? 'ප්‍රධාන ජයග්‍රහණ' : lang === 'ta' ? 'முக்கிய விருதுகள்' : 'Key Awards',
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMandateTab(tab.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                        mandateTab === tab.id
                          ? 'bg-[#111518] text-[#FFCD05] shadow-xs'
                          : 'text-[#525C65] hover:text-[#111518]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#714508]">{t('siteProvince')}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={mandateTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  {mandateTab === 'vision' && (
                    <p className="text-xl sm:text-2xl font-extrabold text-[#111518] leading-snug">
                      {pick(siteConfig.vision)}
                    </p>
                  )}
                  {mandateTab === 'mission' && (
                    <p className="text-base sm:text-lg font-medium text-[#2E3840] leading-relaxed">
                      {pick(siteConfig.mission)}
                    </p>
                  )}
                  {mandateTab === 'awards' && (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      {governanceData.achievements.slice(0, 3).map((aw, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 rounded-2xl bg-[#FDF8EE] p-4 ring-1 ring-[#FFCD05]/40"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#714508]" />
                          <span className="text-xs font-bold text-[#111518] leading-relaxed">
                            {pick(aw.award)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. LATEST NEWS & PUBLIC NOTICES (PLACED DIRECTLY ABOVE ATTRACTIONS — LIVE FROM MYSQL) */}
      <section className="relative bg-white py-20 lg:py-24 border-b border-[#E6EAEF]">
        <div
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#FFCD05]/8 blur-3xl"
          aria-hidden="true"
        />
        <div className="site-container relative">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF8EE] px-3.5 py-1 text-xs font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/60">
                  <span className="h-2 w-2 rounded-full bg-[#F7B500] animate-pulse" />
                  {t('navNews')}
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111518]">
                  {t('latestNewsTitle')}
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#525C65]">
                  {t('latestNewsSubtitle')}
                </p>
              </div>
              <Link
                to="/news"
                className="inline-flex items-center gap-2 rounded-full bg-[#111518] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#714508] transition-colors shrink-0"
              >
                <span>{t('viewAll')}</span>
                <ArrowRight className="h-4 w-4 text-[#FFCD05]" />
              </Link>
            </div>
          </Reveal>

          {loadingNews ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6 h-[460px] animate-pulse rounded-3xl bg-[#F2F4F7]" />
              <div className="lg:col-span-6 space-y-5">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-[140px] animate-pulse rounded-2xl bg-[#F2F4F7]" />
                ))}
              </div>
            </div>
          ) : featuredNews ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
              {/* Featured Editorial Story */}
              <Reveal direction="right" className="lg:col-span-6 flex">
                <Link
                  to={`/news/${featuredNews.slug}`}
                  className="group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-[#111518] w-full min-h-[430px] lg:min-h-[500px] shadow-xl ring-1 ring-black/5"
                >
                  <img
                    src={featuredNews.cover_image || '/assets/images/news-dippitiya-market.jpg'}
                    alt={pickNewsField(featuredNews.title_si, featuredNews.title_en, featuredNews.title_ta)}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090C0E] via-[#090C0E]/55 to-transparent" />
                  <div className="absolute right-5 top-5 flex items-center gap-2 z-10">
                    {Array.isArray(featuredNews.gallery_images) && featuredNews.gallery_images.length > 1 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                        <Images className="h-3.5 w-3.5 text-[#FFCD05]" />
                        {featuredNews.gallery_images.length}
                      </span>
                    )}
                    {featuredNews.youtube_url && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#111518]/90 px-3 py-1 text-xs font-bold text-[#FFCD05] ring-1 ring-[#FFCD05]/50 backdrop-blur-md">
                        <Youtube className="h-3.5 w-3.5" />
                        Video
                      </span>
                    )}
                  </div>
                  <div className="relative z-10 p-7 sm:p-9 text-white">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <CategoryBadge category={featuredNews.category} />
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-[#FFCD05]" />
                        {featuredNews.published_at ? featuredNews.published_at.slice(0, 10) : ''}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold leading-snug group-hover:text-[#FFCD05] transition-colors">
                      {pickNewsField(featuredNews.title_si, featuredNews.title_en, featuredNews.title_ta)}
                    </h3>
                    <p className="mt-3 text-sm text-white/80 line-clamp-3 leading-relaxed">
                      {pickNewsField(featuredNews.excerpt_si, featuredNews.excerpt_en, featuredNews.excerpt_ta)}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#FFCD05]">
                      <span>{t('readMore')}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>

              {/* Secondary Stacked Stories */}
              <StaggerContainer className="lg:col-span-6 flex flex-col justify-between gap-4">
                {secondaryNews.map((post) => (
                  <StaggerItem key={post.id} className="flex-1">
                    <Link
                      to={`/news/${post.slug}`}
                      className="group flex flex-col sm:flex-row h-full overflow-hidden rounded-2xl bg-[#F8FAFC] ring-1 ring-[#E6EAEF] hover:bg-white hover:ring-[#FFCD05] hover:shadow-lg transition-all"
                    >
                      <div className="relative sm:w-48 lg:w-52 shrink-0 aspect-[16/10] sm:aspect-auto bg-[#111518] overflow-hidden">
                        <img
                          src={post.cover_image || '/assets/images/news-supplier-notice.jpg'}
                          alt={pickNewsField(post.title_si, post.title_en, post.title_ta)}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {(post.youtube_url ||
                          (Array.isArray(post.gallery_images) && post.gallery_images.length > 1)) && (
                          <div className="absolute right-2 bottom-2 flex items-center gap-1">
                            {Array.isArray(post.gallery_images) && post.gallery_images.length > 1 && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white">
                                <Images className="h-2.5 w-2.5 text-[#FFCD05]" />
                                {post.gallery_images.length}
                              </span>
                            )}
                            {post.youtube_url && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#111518]/90 px-2 py-0.5 text-[10px] font-bold text-[#FFCD05]">
                                <Youtube className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-center p-5">
                        <div className="flex items-center gap-2.5 mb-2">
                          <CategoryBadge category={post.category} />
                          <span className="text-xs text-[#687279] tabular-nums">
                            {post.published_at ? post.published_at.slice(0, 10) : ''}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-[#111518] line-clamp-2 group-hover:text-[#714508] transition-colors">
                          {pickNewsField(post.title_si, post.title_en, post.title_ta)}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#525C65] line-clamp-2 leading-relaxed">
                          {pickNewsField(post.excerpt_si, post.excerpt_en, post.excerpt_ta)}
                        </p>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          ) : null}
        </div>
      </section>

      {/* 6. DISCOVER ARANAYAKE HERITAGE & NATURE (සංචාරක ස්ථාන) */}
      <section className="bg-[#F8FAFC] pt-20 pb-36 lg:pt-24 lg:pb-40">
        <div className="site-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#714508]">
                  <Compass className="h-4 w-4" />
                  {t('navAttractions')}
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111518]">
                  {t('discoverTitle')}
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#525C65]">
                  {t('discoverSubtitle')}
                </p>
              </div>
              <Link
                to="/attractions"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/70 hover:bg-[#FFCD05] hover:text-[#111518] transition-colors shadow-2xs"
              >
                <span>{t('viewAll')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {attractions.map((place) => (
              <StaggerItem key={place.id}>
                <Link
                  to={`/attractions#${place.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-[#111518] shadow-lg ring-1 ring-black/5"
                >
                  <img
                    src={place.image}
                    alt={pick(place.name)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090C0E]/92 via-[#090C0E]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="text-[11px] font-bold text-[#FFCD05]">
                      {pick(place.elevationOrDistance)}
                    </div>
                    <h3 className="mt-1 text-base font-extrabold leading-snug group-hover:text-[#FFCD05] transition-colors">
                      {pick(place.name)}
                    </h3>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. FLOATING INSTITUTIONAL METRICS BRIDGE OVERLAPPING INTO FOOTER */}
      <section className="relative z-20 -mt-20 -mb-20">
        <div className="site-container">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#161C21] via-[#111518] to-[#2A1C07] p-6 sm:p-9 text-white shadow-2xl shadow-black/35 ring-1 ring-[#FFCD05]/35">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#FFCD05]/15 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
                {stats.map((st) => {
                  const Icon = st.icon;
                  return (
                    <div
                      key={st.value}
                      className="flex items-center gap-4 lg:px-6 first:lg:pl-2"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFCD05]/15 text-[#FFCD05] ring-1 ring-[#FFCD05]/35">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1 whitespace-nowrap text-2xl sm:text-3xl lg:text-[34px] font-black text-[#FFCD05] tabular-nums leading-none">
                          <span>{st.value}</span>
                          {st.unit && (
                            <span className="text-xs sm:text-sm lg:text-base font-bold text-[#FFCD05]/85">
                              {st.unit}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 text-xs sm:text-sm font-semibold text-white/80">
                          {pick(st.label)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
