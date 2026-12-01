import React from 'react';
import { Link } from 'react-router-dom';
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
    <section className="relative overflow-hidden bg-heritage-wash border-b border-[#E8DACB]">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFCD05]/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#714508]" aria-label="Breadcrumb">
          <Link to="/" className="hover:underline">
            {t('navHome')}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="text-[#525C65]">{breadcrumbCurrent}</span>
        </nav>

        {eyebrow && (
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FFCD05]/25 px-3 py-1 text-xs font-bold text-[#482C04]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#714508]" />
            {eyebrow}
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111518] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base text-[#525C65] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
