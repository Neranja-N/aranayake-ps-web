import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CreditCard,
  FileText,
  Scale,
  Briefcase,
  PhoneCall,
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
} from 'lucide-react';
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

  const quickActions = [
    {
      to: '/pay-online',
      icon: CreditCard,
      accent: 'bg-[#FFCD05] text-[#111518]',
      title: { si: 'මාර්ගගත ගෙවීම් (24×7)', en: 'Pay Online (24×7)', ta: 'இணையவழி கட்டணம்' },
      desc: { si: 'වරිපනම්, කඩ කුලී හා වෙන් කිරීම්', en: 'Rates, shop rent & eLG bookings', ta: 'வரிப்பணம், கடை வாடகை' },
    },
    {
      to: '/services',
      icon: Briefcase,
      accent: 'bg-[#111518] text-[#FFCD05]',
      title: { si: 'පුරවැසි සේවා නාමාවලිය', en: 'Citizen Services', ta: 'பொதுமக்கள் சேவைகள்' },
      desc: { si: 'බලපත්‍ර, සැලසුම් අනුමැති සහ ගාස්තු', en: 'Permits, building plans & fees', ta: 'அனுமதிப்பத்திரங்கள் & வரிகள்' },
    },
    {
      to: '/downloads',
      icon: FileText,
      accent: 'bg-[#FDF8EE] text-[#714508]',
      title: { si: 'අයදුම්පත්‍ර සහ ලේඛන', en: 'Forms & Downloads', ta: 'விண்ணப்பங்கள் (PDF)' },
      desc: { si: 'නිල PDF අයදුම්පත් ක්ෂණිකව බාගන්න', en: 'Official PDF forms & council reports', ta: 'அதிகாரப்பூர்வ PDF படிவங்கள்' },
    },
    {
      to: '/rti',
      icon: Scale,
      accent: 'bg-[#FDF8EE] text-[#714508]',
      title: { si: 'තොරතුරු අයිතිය (RTI)', en: 'Right to Information', ta: 'தகவல் அறியும் உரிமை' },
      desc: { si: 'RTI 01 අයදුම්පත හා නිලධාරී විස්තර', en: 'RTI-01 form & designated officers', ta: 'RTI-01 படிவம் & அதிகாரிகள்' },
    },
    {
      to: '/contact',
      icon: PhoneCall,
      accent: 'bg-[#FDF8EE] text-[#714508]',
      title: { si: 'අප අමතන්න / පැමිණිලි', en: 'Contact & Inquiries', ta: 'தொடர்பு & முறைப்பாடுகள்' },
      desc: { si: 'දිප්පිටිය කාර්යාලය — 035 2258075', en: 'Dippitiya office, hotline & map', ta: 'திப்பிட்டிய அலுவலகம்' },
    },
  ];

  const stats = [
    { value: '1988', label: { si: 'ස්ථාපිත වර්ෂය', en: 'Established Year', ta: 'நிறுவப்பட்ட ஆண்டு' } },
    { value: '118.84 km²', label: { si: 'බල ප්‍රදේශය', en: 'Jurisdiction Area', ta: 'அதிகாரப் பரப்பளவு' } },
    { value: '05', label: { si: 'ප්‍රධාන අංශ', en: 'Core Divisions', ta: 'முக்கிய பிரிவுகள்' } },
    { value: '10+', label: { si: 'පළාත් හා ජාතික සම්මාන', en: 'Provincial & National Awards', ta: 'மாகாண & தேசிய விருதுகள்' } },
  ];

  const featuredNews = latestNews[0];
  const secondaryNews = latestNews.slice(1, 4);

  return (
    <div className="overflow-x-clip">
      {/* 1. FULL-BLEED ANIMATED CINEMATIC HERO SLIDER */}
      <HeroSlider />

      {/* 2. FLOATING BENTO QUICK-ACCESS DOCK */}
      <section className="site-container -mt-14 relative z-20">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {quickActions.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.to}>
                <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 320, damping: 24 }}>
                  <Link
                    to={card.to}
                    className="group flex h-full flex-col justify-between rounded-2xl bg-white/95 backdrop-blur-md p-5 shadow-xl shadow-slate-900/8 ring-1 ring-[#E6EAEF] hover:ring-[#FFCD05] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${card.accent} shadow-xs`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#687279] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#714508] transition-all" />
                      </div>
                      <h2 className="mt-4 text-sm font-extrabold text-[#111518] group-hover:text-[#714508] transition-colors">
                        {pick(card.title)}
                      </h2>
                      <p className="mt-1.5 text-xs text-[#525C65] leading-relaxed">
                        {pick(card.desc)}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* 3. ASYMMETRIC EDITORIAL NEWSROOM (LIVE FROM MYSQL API) */}
      <section className="site-container py-20 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF8EE] px-3.5 py-1 text-xs font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/50">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7B500]" />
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
              className="inline-flex items-center gap-2 rounded-full bg-[#111518] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#20282E] transition-colors shrink-0"
            >
              <span>{t('viewAll')}</span>
              <ArrowRight className="h-4 w-4 text-[#FFCD05]" />
            </Link>
          </div>
        </Reveal>

        {loadingNews ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 h-[460px] animate-pulse rounded-3xl bg-[#ECEFF3]" />
            <div className="lg:col-span-6 space-y-5">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-[140px] animate-pulse rounded-2xl bg-[#ECEFF3]" />
              ))}
            </div>
          </div>
        ) : featuredNews ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Left Large Featured Editorial Story */}
            <Reveal direction="right" className="lg:col-span-6 flex">
              <Link
                to={`/news/${featuredNews.slug}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-[#111518] w-full min-h-[420px] lg:min-h-[500px] shadow-xl ring-1 ring-black/5"
              >
                <img
                  src={featuredNews.cover_image || '/assets/images/news-dippitiya-market.jpg'}
                  alt={pickNewsField(featuredNews.title_si, featuredNews.title_en, featuredNews.title_ta)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090C0E] via-[#090C0E]/55 to-transparent" />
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

            {/* Right Stacked Story List */}
            <StaggerContainer className="lg:col-span-6 flex flex-col justify-between gap-4">
              {secondaryNews.map((post) => (
                <StaggerItem key={post.id} className="flex-1">
                  <Link
                    to={`/news/${post.slug}`}
                    className="group flex flex-col sm:flex-row h-full overflow-hidden rounded-2xl bg-white ring-1 ring-[#E6EAEF] hover:ring-[#FFCD05] hover:shadow-lg transition-all"
                  >
                    <div className="relative sm:w-48 lg:w-52 shrink-0 aspect-[16/10] sm:aspect-auto bg-[#111518] overflow-hidden">
                      <img
                        src={post.cover_image || '/assets/images/news-supplier-notice.jpg'}
                        alt={pickNewsField(post.title_si, post.title_en, post.title_ta)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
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
      </section>

      {/* 4. MODERN NUMBERED COUNCIL DIVISIONS SHOWCASE */}
      <section className="bg-white border-y border-[#E6EAEF] py-20 lg:py-24 bg-civic-grid">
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

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div, index) => {
              const Icon = DIVISION_ICONS[div.icon];
              return (
                <StaggerItem key={div.id}>
                  <Link
                    to={`/divisions#${div.slug}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-7 shadow-xs ring-1 ring-[#E6EAEF] hover:-translate-y-1.5 hover:ring-[#FFCD05] hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/40 group-hover:bg-[#FFCD05] group-hover:text-[#111518] transition-colors">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-3xl font-black text-[#ECEFF3] group-hover:text-[#FFCD05]/45 transition-colors tabular-nums">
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

            {/* Highlighted Dark Bento Card: Official PDFs & Forms */}
            <StaggerItem>
              <Link
                to="/downloads"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#111518] p-7 text-white shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FFCD05]/20 blur-2xl group-hover:bg-[#FFCD05]/30 transition-colors"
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

      {/* 5. ARCHITECTURAL HERITAGE, STATS & LEADERSHIP BAND */}
      <section className="bg-heritage-wash py-20 lg:py-24 border-b border-[#E8DACB]">
        <div className="site-container space-y-14">
          {/* Widescreen Institutional Metrics Strip */}
          <Reveal>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 rounded-3xl bg-[#111518] p-6 sm:p-8 text-white shadow-xl">
              {stats.map((st) => (
                <div key={st.value} className="px-3 py-2 border-l-2 border-[#FFCD05]/60">
                  <div className="text-2xl sm:text-4xl font-black text-[#FFCD05] tabular-nums">
                    {st.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-white/80">
                    {pick(st.label)}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Vision/Mission + Leadership Portraits */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            <Reveal direction="right" className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/60">
                  <Award className="h-3.5 w-3.5" />
                  {t('leadershipTitle')}
                </div>

                <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#E8DACB]">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#714508]">
                    {t('visionLabel')}
                  </div>
                  <p className="mt-2.5 text-xl font-extrabold text-[#111518] leading-snug">
                    {pick(siteConfig.vision)}
                  </p>
                </div>

                <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#E8DACB]">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#714508]">
                    {t('missionLabel')}
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base text-[#525C65] leading-relaxed">
                    {pick(siteConfig.mission)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FDF8EE] p-5 ring-1 ring-[#FFCD05]/40 space-y-2">
                  {governanceData.achievements.slice(0, 2).map((aw, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs font-bold text-[#482C04]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#714508]" />
                      <span>{pick(aw.award)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111518] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#20282E] transition-colors"
                >
                  <span>{t('navAbout')}</span>
                  <ArrowRight className="h-4 w-4 text-[#FFCD05]" />
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {governanceData.leaders.map((leader) => (
                <StaggerItem key={leader.image} className="flex">
                  <div className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#E8DACB] hover:shadow-xl transition-all w-full">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F4F7]">
                      <img
                        src={leader.image}
                        alt={pick(leader.role)}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="self-start rounded-full bg-[#FDF8EE] px-3 py-1 text-[11px] font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/50">
                        {pick(leader.role)}
                      </span>
                      <h3 className="mt-3 text-lg font-extrabold text-[#111518]">
                        {pick(leader.name)}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#525C65] leading-relaxed">
                        {pick(leader.note)}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 6. WIDESCREEN DISCOVER ARANAYAKE HERITAGE GALLERY */}
      <section className="site-container py-20 lg:py-24">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#FDF8EE] px-5 py-2.5 text-sm font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/60 hover:bg-[#FFCD05] hover:text-[#111518] transition-colors"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#090C0E]/92 via-[#090C0E]/20 to-transparent" />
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
      </section>
    </div>
  );
};
