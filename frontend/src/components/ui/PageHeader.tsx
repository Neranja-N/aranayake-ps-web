import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbCurrent: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumbCurrent,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-heritage-wash bg-civic-grid border-b border-[#E8DACB]">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FFCD05]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="site-container py-14 lg:py-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className="mb-4 flex items-center gap-1.5 text-xs font-bold text-[#714508]" aria-label="Breadcrumb">
            <Link to="/" className="hover:underline">
              {t('navHome')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-[#525C65]">{breadcrumbCurrent}</span>
          </nav>

          {eyebrow && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-extrabold text-[#482C04] ring-1 ring-[#FFCD05]/60 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F7B500]" />
              {eyebrow}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111518] max-w-4xl leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#525C65] leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
