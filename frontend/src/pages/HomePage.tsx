import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  CreditCard,
  FileText,
  Scale,
  Briefcase,
  PhoneCall,
  ArrowRight,
  Droplets,
  Coins,
  HardHat,
  Building2,
  Calculator,
  Calendar,
  Award,
  Compass,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { divisions } from '../data/divisions';
import { citizenServices } from '../data/services';
import { governanceData } from '../data/governance';
import { attractions } from '../data/attractions';
import { fetchPublicNews } from '../services/newsApi';
import type { NewsPost } from '../types';
import { CategoryBadge } from '../components/ui/CategoryBadge';

const DIVISION_ICONS = {
  droplets: Droplets,
  coins: Coins,
  'hard-hat': HardHat,
  building: Building2,
  calculator: Calculator,
};

export const HomePage: React.FC = () => {
  const { t, pick, pickNewsField, lang } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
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

  const quickActions = [
    {
      to: '/pay-online',
      icon: CreditCard,
      accent: 'bg-[#FFCD05] text-[#111518]',
      title: { si: 'මාර්ගගත ගෙවීම් (24×7)', en: 'Pay Online (24×7)', ta: 'இணையவழி கட்டணம்' },
      desc: { si: 'වරිපනම්, කඩ කුලී හා වෙන් කිරීම්', en: 'Rates, shop rent & bookings via eLG', ta: 'வரிப்பணம், கடை வாடகை' },
    },
    {
      to: '/services',
      icon: Briefcase,
      accent: 'bg-[#111518] text-[#FFCD05]',
      title: { si: 'පුරවැසි සේවා නාමාවලිය', en: 'Citizen Services', ta: 'பொதுமக்கள் சேவைகள்' },
      desc: { si: 'බලපත්‍ර, සැලසුම් අනුමැති සහ ගාස්තු', en: 'Permits, building plans & tax guides', ta: 'அனுமதிப்பத்திரங்கள் & வரிகள்' },
    },
    {
      to: '/downloads',
      icon: FileText,
      accent: 'bg-[#FDF8EE] text-[#714508]',
      title: { si: 'අයදුම්පත්‍ර සහ ලේඛන', en: 'Forms & Downloads', ta: 'விண்ணப்பங்கள் (PDF)' },
      desc: { si: 'නිල PDF අයදුම්පත් ක්ෂණිකව බාගන්න', en: 'Official PDF forms, acts & reports', ta: 'அதிகாரப்பூர்வ PDF படிவங்கள்' },
    },
    {
      to: '/rti',
      icon: Scale,
      accent: 'bg-[#FDF8EE] text-[#714508]',
      title: { si: 'තොරතුරු දැනගැනීමේ අයිතිය', en: 'Right to Information', ta: 'தகவல் அறியும் உரிமை' },
      desc: { si: 'RTI 01 අයදුම්පත හා නිලධාරී විස්තර', en: 'RTI-01 form & designated officers', ta: 'RTI-01 படிவம் & அதிகாரிகள்' },
    },
    {
      to: '/contact',
      icon: PhoneCall,
      accent: 'bg-[#FDF8EE] text-[#714508]',
      title: { si: 'අප අමතන්න / පැමිණිලි', en: 'Contact & Inquiries', ta: 'தொடர்பு & முறைப்பாடுகள்' },
      desc: { si: 'දිප්පිටිය ප්‍රධාන කාර්යාලය — 035 2258075', en: 'Dippitiya office, hotline & map', ta: 'திப்பிட்டிய அலுவலகம்' },
    },
  ];

  const stats = [
    { value: '1988', label: { si: 'ස්ථාපිත වර්ෂය', en: 'Established', ta: 'நிறுவப்பட்ட ஆண்டு' } },
    { value: '118.84 km²', label: { si: 'බල ප්‍රදේශය', en: 'Jurisdiction Area', ta: 'அதிகாரப் பரப்பளவு' } },
    { value: '05', label: { si: 'ප්‍රධාන අංශ', en: 'Core Divisions', ta: 'முக்கிய பிரிவுகள்' } },
    { value: '24×7', label: { si: 'මාර්ගගත ගෙවීම්', en: 'Online eLG Pay', ta: 'இணையவழி கட்டணம்' } },
  ];

  return (
    <div>
      {/* 1. MODERN EDITORIAL HERITAGE HERO */}
      <section className="relative overflow-hidden bg-[#111518] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 scale-[1.02]"
          style={{ backgroundImage: "url('/assets/images/hero-aranayake-1.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111518] via-[#111518]/88 to-[#482C04]/70"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl animate-fade-up">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFCD05]/15 px-3.5 py-1.5 text-xs font-bold text-[#FFCD05] ring-1 ring-[#FFCD05]/35 backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5" />
              {t('siteProvince')}
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.2]">
              {t('heroTitle')}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>

            {/* Interactive Citizen Service Search Bar */}
            <div className="mt-8 relative max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-2xl bg-white p-1.5 shadow-2xl ring-2 ring-white/20 focus-within:ring-[#FFCD05]"
              >
                <Search className="ml-3.5 h-5 w-5 text-[#687279] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#111518] placeholder:text-[#687279] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#FFCD05] px-5 py-3 text-sm font-bold text-[#111518] hover:bg-[#F7B500] transition-colors cursor-pointer"
                >
                  {t('searchButton')}
                </button>
              </form>

              {/* Live Search Autocomplete Dropdown */}
              {searchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-[#EDEFF2]">
                  {searchMatches.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services?q=${encodeURIComponent(pick(svc.title))}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-[#111518] hover:bg-[#FDF8EE] border-b border-[#EDEFF2] last:border-0"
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

            {/* Key Institutional Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-white/15 pt-8">
              {stats.map((st) => (
                <div key={st.value}>
                  <div className="text-2xl font-extrabold text-[#FFCD05] tabular-nums">
                    {st.value}
                  </div>
                  <div className="text-xs text-white/75 mt-0.5">{pick(st.label)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK CITIZEN ACCESS BENTO STRIP */}
      <section className="mx-auto max-w-7xl px-4 -mt-8 relative z-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {quickActions.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col justify-between rounded-2xl bg-white p-5 shadow-md shadow-slate-900/5 ring-1 ring-[#EDEFF2] hover:-translate-y-1 hover:shadow-xl hover:ring-[#FFCD05] transition-all"
              >
                <div>
                  <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${card.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-sm font-bold text-[#111518] group-hover:text-[#714508] transition-colors">
                    {pick(card.title)}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#525C65] leading-relaxed">
                    {pick(card.desc)}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#714508]">
                  <span>{t('readMore')}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. FIVE COUNCIL DIVISIONS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#714508]">
              {t('siteName')}
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111518]">
              {t('divisionsTitle')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#525C65]">
              {t('divisionsSubtitle')}
            </p>
          </div>
          <Link
            to="/divisions"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#714508] hover:text-[#482C04]"
          >
            {t('viewAll')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {divisions.map((div) => {
            const Icon = DIVISION_ICONS[div.icon];
            return (
              <Link
                key={div.id}
                to={`/divisions#${div.slug}`}
                className="group rounded-2xl bg-white p-6 ring-1 ring-[#EDEFF2] hover:bg-[#FDFCFB] hover:ring-[#FFCD05] hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508] group-hover:bg-[#FFCD05] group-hover:text-[#111518] transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#687279] group-hover:text-[#714508] group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#111518]">
                  {pick(div.name)}
                </h3>
                <p className="mt-2 text-sm text-[#525C65] leading-relaxed">
                  {pick(div.shortDesc)}
                </p>
              </Link>
            );
          })}

          {/* CTA Card to Official Downloads */}
          <Link
            to="/downloads"
            className="group flex flex-col justify-between rounded-2xl bg-[#111518] p-6 text-white ring-1 ring-[#111518] hover:bg-[#20282E] transition-all"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFCD05] text-[#111518]">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">
                {lang === 'si'
                  ? 'ප්‍රයෝජනවත් ලියකියවිලි සහ අයදුම්පත්'
                  : lang === 'ta'
                  ? 'முக்கிய ஆவணங்கள் & விண்ணப்பங்கள்'
                  : 'Official Applications & Reports'}
              </h3>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">
                {lang === 'si'
                  ? 'වෙළඳ බලපත්‍ර, RTI-01, ගොඩනැගිලි, ආදාහනාගාර ඇතුළු සියලු නිල PDF අයදුම්පත් එකම තැනකින් බාගත කරන්න.'
                  : lang === 'ta'
                  ? 'வர்த்தக அனுமதி, RTI-01 மற்றும் அனைத்து உத்தியோகபூர்வ PDF படிவங்களையும் பதிவிறக்கவும்.'
                  : 'Download verified Sinhala PDF application forms, financial reports, and governing Acts in one clean library.'}
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#FFCD05]">
              <span>{t('downloadPdf')}</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* 4. LIVE NEWS & PUBLIC NOTICES (HOSTINGER MYSQL BACKED) */}
      <section className="bg-white border-y border-[#EDEFF2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#714508]">
                {t('navNews')}
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111518]">
                {t('latestNewsTitle')}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#525C65]">
                {t('latestNewsSubtitle')}
              </p>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDF8EE] px-4 py-2.5 text-sm font-bold text-[#714508] ring-1 ring-[#FFCD05]/60 hover:bg-[#FFCD05] hover:text-[#111518] transition-colors"
            >
              {t('viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadingNews ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-80 animate-pulse rounded-2xl bg-[#F4F6F8]" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {latestNews.map((post) => (
                <Link
                  key={post.id}
                  to={`/news/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-[#F9FAFB] ring-1 ring-[#EDEFF2] hover:bg-white hover:shadow-xl hover:ring-[#FFCD05] transition-all"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#20282E]">
                    <img
                      src={post.cover_image || '/assets/images/news-supplier-notice.jpg'}
                      alt={pickNewsField(post.title_si, post.title_en, post.title_ta)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3">
                      <CategoryBadge category={post.category} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1.5 text-xs text-[#687279] tabular-nums mb-2">
                      <Calendar className="h-3.5 w-3.5 text-[#714508]" />
                      {post.published_at ? post.published_at.slice(0, 10) : ''}
                    </div>
                    <h3 className="text-sm font-bold text-[#111518] line-clamp-2 group-hover:text-[#714508] transition-colors">
                      {pickNewsField(post.title_si, post.title_en, post.title_ta)}
                    </h3>
                    <p className="mt-2 text-xs text-[#525C65] line-clamp-3 flex-1 leading-relaxed">
                      {pickNewsField(post.excerpt_si, post.excerpt_en, post.excerpt_ta)}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#714508]">
                      {t('readMore')}
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. VISION, MISSION & LEADERSHIP */}
      <section className="bg-heritage-wash py-20 border-b border-[#E8DACB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Vision & Mission */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFCD05]/25 px-3 py-1 text-xs font-bold text-[#482C04]">
                <Award className="h-3.5 w-3.5" />
                {t('leadershipTitle')}
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#E8DACB]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#714508]">
                  {t('visionLabel')}
                </div>
                <p className="mt-2 text-lg font-extrabold text-[#111518] leading-snug">
                  {pick(siteConfig.vision)}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#E8DACB]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#714508]">
                  {t('missionLabel')}
                </div>
                <p className="mt-2 text-sm text-[#525C65] leading-relaxed">
                  {pick(siteConfig.mission)}
                </p>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#111518] px-5 py-3 text-sm font-bold text-white hover:bg-[#20282E] transition-colors"
              >
                {t('navAbout')}
                <ArrowRight className="h-4 w-4 text-[#FFCD05]" />
              </Link>
            </div>

            {/* Leadership Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {governanceData.leaders.map((leader) => (
                <div
                  key={leader.image}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#E8DACB]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F6F8]">
                    <img
                      src={leader.image}
                      alt={pick(leader.role)}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-md bg-[#FDF8EE] px-2.5 py-1 text-[11px] font-bold text-[#714508]">
                      {pick(leader.role)}
                    </span>
                    <h3 className="mt-2.5 text-base font-bold text-[#111518]">
                      {pick(leader.name)}
                    </h3>
                    <p className="mt-2 text-xs text-[#525C65] leading-relaxed">
                      {pick(leader.note)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. DISCOVER ARANAYAKE HERITAGE & NATURE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#714508]">
              <Compass className="h-3.5 w-3.5" />
              {t('navAttractions')}
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111518]">
              {t('discoverTitle')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#525C65]">
              {t('discoverSubtitle')}
            </p>
          </div>
          <Link
            to="/attractions"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#714508] hover:text-[#482C04]"
          >
            {t('viewAll')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {attractions.map((place) => (
            <Link
              key={place.id}
              to={`/attractions#${place.slug}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#111518] shadow-md"
            >
              <img
                src={place.image}
                alt={pick(place.name)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-[#111518]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <div className="text-[11px] font-semibold text-[#FFCD05]">
                  {pick(place.elevationOrDistance)}
                </div>
                <h3 className="mt-0.5 text-sm font-bold leading-snug">
                  {pick(place.name)}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
