import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Phone,
  Clock,
  Menu,
  X,
  CreditCard,
  Globe,
  ShieldCheck,
  ChevronDown,
  Building2,
  Layers,
  Scale,
  Briefcase,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { siteConfig } from '../../data/siteConfig';
import type { Language } from '../../types';

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'si', label: 'සිංහල' },
  { code: 'en', label: 'EN' },
  { code: 'ta', label: 'தமிழ்' },
];

type DropdownKey = 'council' | 'services' | null;

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const councilItems = [
    {
      to: '/about',
      icon: Building2,
      title: lang === 'si' ? 'අප ගැන සහ ඉතිහාසය' : lang === 'ta' ? 'எம்மைப் பற்றி & வரலாறு' : 'About & Governance',
      desc: lang === 'si' ? 'දැක්ම, 1988 ඉතිහාසය, සිතියම, සම්මාන සහ කාර්ය මණ්ඩලය' : 'Vision, 1988 heritage, council map, awards & cadre',
    },
    {
      to: '/divisions',
      icon: Layers,
      title: lang === 'si' ? 'ප්‍රධාන අංශ පහ' : lang === 'ta' ? 'ஐந்து முக்கிய பிரிவுகள்' : 'Five Council Divisions',
      desc: lang === 'si' ? 'උපයෝගීතා, ආදායම්, සංවර්ධන, ආයතනික සහ ගිණුම් අංශ' : 'Utilities, Revenue, Development, Admin & Accounts',
    },
    {
      to: '/rti',
      icon: Scale,
      title: t('navRti'),
      desc: lang === 'si' ? '2016 අංක 12 පනත — නිලධාරී විස්තර සහ RTI-01 පෝරමය' : 'Act No. 12 of 2016 — Officers & RTI-01 form',
    },
  ];

  const serviceItems = [
    {
      to: '/services',
      icon: Briefcase,
      title: lang === 'si' ? 'පුරවැසි සේවා නාමාවලිය' : lang === 'ta' ? 'பொதுமக்கள் சேவைகள்' : 'Citizen Services Directory',
      desc: lang === 'si' ? 'බලපත්‍ර, වරිපනම්, ගොඩනැගිලි සැලසුම් සහ ගාස්තු විස්තර' : 'Licenses, assessment tax, building plans & fees',
    },
    {
      to: '/downloads',
      icon: FileText,
      title: lang === 'si' ? 'අයදුම්පත්‍ර සහ ලේඛන (PDF)' : lang === 'ta' ? 'விண்ணப்பங்கள் & ஆவணங்கள்' : 'Forms, Reports & Acts',
      desc: lang === 'si' ? 'නිල සිංහල PDF අයදුම්පත් සහ සභා වාර්තා බාගත කරන්න' : 'Download official PDF applications & statutory Acts',
    },
    {
      to: '/pay-online',
      icon: CreditCard,
      title: lang === 'si' ? 'මාර්ගගත ගෙවීම් (24×7 eLG)' : lang === 'ta' ? 'இணையவழி கட்டணம் (eLG)' : '24×7 Online Payments',
      desc: lang === 'si' ? 'වරිපනම්, කඩ කුලී සහ පහසුකම් වෙන් කිරීම් ආරක්ෂිතව ගෙවන්න' : 'Settle rates, shop rent & bookings securely online',
    },
  ];

  const isCouncilActive = ['/about', '/divisions', '/rti'].includes(pathname);
  const isServicesActive = ['/services', '/downloads', '/pay-online'].includes(pathname);

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Ceremonial Gold Accent Line + Live Scroll Progress */}
      <div className="relative h-1 w-full bg-[#1C2329]">
        <div className="gold-accent-bar absolute inset-0 opacity-35" />
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="absolute inset-0 bg-gradient-to-r from-[#FFCD05] via-[#FFD83D] to-[#F7B500]"
        />
      </div>

      {/* Government Utility Bar */}
      <div className="bg-[#0C1013] text-white/85 text-xs border-b border-white/10">
        <div className="site-container flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex items-center gap-5 min-w-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-white/75 whitespace-nowrap">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FFCD05] shrink-0" />
              {t('officialPortalBadge')}
            </span>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFCD05] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#FFCD05] shrink-0" />
              {siteConfig.phone}
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-white/65 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-[#FFCD05] shrink-0" />
              {t('officeHoursValue')}
            </span>
          </div>

          {/* Trilingual Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <Globe className="h-3.5 w-3.5 text-[#FFCD05] hidden sm:block" />
            <div
              className="inline-flex rounded-full bg-white/10 p-0.5 ring-1 ring-white/15"
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`whitespace-nowrap rounded-full px-3 py-0.5 text-[11px] font-bold transition-all cursor-pointer ${
                    lang === opt.code
                      ? 'bg-[#FFCD05] text-[#111518] shadow-xs'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'glass-panel border-[#E6EAEF] shadow-lg shadow-slate-900/5 py-2.5'
            : 'bg-white border-[#ECEFF3] py-3.5'
        }`}
      >
        <div className="site-container flex items-center justify-between gap-4">
          {/* Official Emblem & Title */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/assets/emblem/sri-lanka-emblem.png"
              alt="Emblem of Sri Lanka"
              className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#111518] whitespace-nowrap">
                {t('siteName')}
              </div>
              <div className="text-[11px] font-semibold text-[#714508] whitespace-nowrap hidden sm:block">
                {t('siteProvince')}
              </div>
            </div>
          </Link>

          {/* Clean Zero-Wrap Desktop Navigation (6 compact top-level slots) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                  isActive
                    ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                    : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F8FAFC]'
                }`
              }
            >
              {t('navHome')}
            </NavLink>

            {/* Council Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('council')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'council' ? null : 'council')}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all cursor-pointer ${
                  isCouncilActive || openMenu === 'council'
                    ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                    : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F8FAFC]'
                }`}
              >
                <span>{lang === 'si' ? 'සභාව' : lang === 'ta' ? 'சபை' : 'Council'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'council' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'council' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-0 top-full pt-2 w-[340px] z-50"
                  >
                    <div className="rounded-2xl bg-white p-2.5 shadow-2xl shadow-slate-900/12 ring-1 ring-[#E6EAEF]">
                      {councilItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="group flex items-start gap-3 rounded-xl p-3 hover:bg-[#FDF8EE] transition-colors"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#714508] ring-1 ring-[#E6EAEF] group-hover:bg-[#FFCD05] group-hover:text-[#111518] group-hover:ring-[#FFCD05] transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#111518] group-hover:text-[#714508]">
                                {item.title}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#525C65] leading-snug">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('services')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all cursor-pointer ${
                  isServicesActive || openMenu === 'services'
                    ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                    : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F8FAFC]'
                }`}
              >
                <span>{t('navServices')}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-0 top-full pt-2 w-[350px] z-50"
                  >
                    <div className="rounded-2xl bg-white p-2.5 shadow-2xl shadow-slate-900/12 ring-1 ring-[#E6EAEF]">
                      {serviceItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="group flex items-start gap-3 rounded-xl p-3 hover:bg-[#FDF8EE] transition-colors"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#714508] ring-1 ring-[#E6EAEF] group-hover:bg-[#FFCD05] group-hover:text-[#111518] group-hover:ring-[#FFCD05] transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#111518] group-hover:text-[#714508]">
                                {item.title}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#525C65] leading-snug">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/news"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                  isActive
                    ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                    : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F8FAFC]'
                }`
              }
            >
              {t('navNews')}
            </NavLink>

            <NavLink
              to="/attractions"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                  isActive
                    ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                    : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F8FAFC]'
                }`
              }
            >
              {lang === 'si' ? 'සංචාරක' : t('navAttractions')}
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                  isActive
                    ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                    : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F8FAFC]'
                }`
              }
            >
              {t('navContact')}
            </NavLink>
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/pay-online"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFCD05] px-4 py-2.5 text-xs font-extrabold text-[#111518] shadow-sm shadow-[#FFCD05]/25 hover:bg-[#F7B500] hover:shadow-md transition-all"
            >
              <CreditCard className="h-3.5 w-3.5 shrink-0" />
              <span>{t('payOnline')}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#E6EAEF] bg-white p-2.5 text-[#111518] hover:bg-[#F8FAFC] cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-b border-[#E6EAEF] bg-white shadow-2xl"
          >
            <div className="site-container py-5 space-y-4">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {[
                  { to: '/', label: t('navHome') },
                  { to: '/about', label: t('navAbout') },
                  { to: '/divisions', label: t('navDivisions') },
                  { to: '/services', label: t('navServices') },
                  { to: '/downloads', label: t('navDownloads') },
                  { to: '/rti', label: t('navRti') },
                  { to: '/news', label: t('navNews') },
                  { to: '/attractions', label: t('navAttractions') },
                  { to: '/contact', label: t('navContact') },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60'
                          : 'text-[#2E3840] hover:bg-[#F8FAFC]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E6EAEF]">
                <Link
                  to="/pay-online"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FFCD05] px-5 py-3 text-sm font-extrabold text-[#111518] hover:bg-[#F7B500]"
                >
                  <CreditCard className="h-4 w-4" />
                  {t('payOnline')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
