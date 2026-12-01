import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Smartphone,
  Mail,
  ExternalLink,
  Lock,
  Facebook,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { siteConfig } from '../../data/siteConfig';

export const Footer: React.FC = () => {
  const { t, pick } = useLanguage();
  const { pathname } = useLocation();
  const hasStatsOverlap = pathname === '/';

  return (
    <footer className="relative bg-[#0C1013] text-white/85">
      <div className="gold-accent-bar h-1 w-full" />

      <div className={`site-container pb-14 ${hasStatsOverlap ? 'pt-32 lg:pt-36' : 'pt-16'}`}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Institutional Identity */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/emblem/sri-lanka-emblem.png"
                alt="Emblem of Sri Lanka"
                className="h-14 w-auto rounded-lg bg-white/95 p-1.5 shadow-sm"
              />
              <div>
                <h2 className="text-lg font-extrabold text-white">{t('siteName')}</h2>
                <p className="text-xs font-semibold text-[#FFCD05]">{t('siteProvince')}</p>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              {pick(siteConfig.mission)}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-white ring-1 ring-white/10 hover:bg-[#FFCD05] hover:text-[#111518] transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-white ring-1 ring-white/10 hover:bg-[#FFCD05] hover:text-[#111518] transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Portal Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#FFCD05] mb-4">
              {t('footerQuickLinks')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-white/70 hover:text-[#FFCD05] transition-colors">{t('navAbout')}</Link></li>
              <li><Link to="/divisions" className="text-white/70 hover:text-[#FFCD05] transition-colors">{t('navDivisions')}</Link></li>
              <li><Link to="/services" className="text-white/70 hover:text-[#FFCD05] transition-colors">{t('navServices')}</Link></li>
              <li><Link to="/downloads" className="text-white/70 hover:text-[#FFCD05] transition-colors">{t('navDownloads')}</Link></li>
              <li><Link to="/rti" className="text-white/70 hover:text-[#FFCD05] transition-colors">{t('navRti')}</Link></li>
              <li><Link to="/pay-online" className="text-white/70 hover:text-[#FFCD05] transition-colors">{t('payOnline')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Official Government Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#FFCD05] mb-4">
              {t('footerUsefulLinks')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.govLinks.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-white/70 hover:text-[#FFCD05] transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5 mt-1 shrink-0 text-[#FFCD05]/70" />
                    <span>{pick(item.label)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#FFCD05] mb-4">
              {t('footerContactTitle')}
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#FFCD05]" />
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {pick(siteConfig.address)}
                </a>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#FFCD05]" />
                <a href={siteConfig.phoneHref} className="hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Smartphone className="h-4 w-4 shrink-0 text-[#FFCD05]" />
                <a href={siteConfig.mobileHref} className="hover:text-white transition-colors">
                  {siteConfig.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FFCD05]" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Staff Portal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>{t('copyrightText')}</p>
          <div className="flex items-center gap-4">
            <span className="tabular-nums font-medium">{siteConfig.domain}</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-3.5 py-1.5 text-white/80 ring-1 ring-white/10 hover:bg-[#FFCD05] hover:text-[#111518] transition-all"
            >
              <Lock className="h-3 w-3" />
              {t('staffPortal')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
