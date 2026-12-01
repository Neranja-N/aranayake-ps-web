import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Phone,
  Clock,
  Menu,
  X,
  CreditCard,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { siteConfig } from '../../data/siteConfig';
import type { Language } from '../../types';

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'si', label: 'සිංහල' },
  { code: 'en', label: 'EN' },
  { code: 'ta', label: 'தமிழ்' },
];

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t('navHome'), end: true },
    { to: '/about', label: t('navAbout') },
    { to: '/divisions', label: t('navDivisions') },
    { to: '/services', label: t('navServices') },
    { to: '/news', label: t('navNews') },
    { to: '/downloads', label: t('navDownloads') },
    { to: '/rti', label: t('navRti') },
    { to: '/attractions', label: t('navAttractions') },
    { to: '/contact', label: t('navContact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Official Ceremonial Gold Accent Line */}
      <div className="gold-accent-bar h-1 w-full" />

      {/* Government Trust Top Bar */}
      <div className="bg-[#111518] text-white/90 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-white/80 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FFCD05]" />
              {t('officialPortalBadge')}
            </span>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFCD05] transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#FFCD05]" />
              {siteConfig.phone}
            </a>
            <span className="hidden items-center gap-1.5 text-white/70 sm:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#FFCD05]" />
              {t('officeHoursValue')}
            </span>
          </div>

          {/* Trilingual Switcher */}
          <div className="flex items-center gap-2">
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
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-all cursor-pointer ${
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

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#EDEFF2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Logo + Sri Lanka Emblem */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/assets/emblem/sri-lanka-emblem.png"
              alt="Emblem of Sri Lanka"
              className="h-12 w-auto object-contain transition-transform group-hover:scale-[1.03]"
            />
            <div className="leading-tight">
              <div className="text-base sm:text-lg font-extrabold tracking-tight text-[#111518]">
                {t('siteName')}
              </div>
              <div className="text-[11px] font-medium text-[#714508]">
                {t('siteProvince')}
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative rounded-lg px-2.5 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[#714508] bg-[#FDF8EE]'
                      : 'text-[#2E3840] hover:text-[#111518] hover:bg-[#F9FAFB]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/pay-online"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#FFCD05] px-4 py-2.5 text-xs font-bold text-[#111518] shadow-xs hover:bg-[#F7B500] transition-all"
            >
              <CreditCard className="h-4 w-4" />
              {t('payOnline')}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex xl:hidden items-center justify-center rounded-xl border border-[#EDEFF2] bg-white p-2 text-[#111518] hover:bg-[#F9FAFB] cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-b border-[#EDEFF2] bg-white shadow-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FDF8EE] text-[#714508] border-l-4 border-[#FFCD05]'
                      : 'text-[#2E3840] hover:bg-[#F9FAFB]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-[#EDEFF2]">
              <Link
                to="/pay-online"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFCD05] px-4 py-3 text-sm font-bold text-[#111518] hover:bg-[#F7B500]"
              >
                <CreditCard className="h-4 w-4" />
                {t('payOnline')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
