import React from 'react';
import type { NewsCategory } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';

// Strict Aranayake PS Brand Palette (Gold, Heritage Bronze, Warm Sand, Slate Ink)
const STYLE_MAP: Record<NewsCategory, string> = {
  news: 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60',
  notice: 'bg-[#FFCD05] text-[#111518] ring-1 ring-[#F7B500]',
  tender: 'bg-[#111518] text-[#FFCD05] ring-1 ring-[#2E3840]',
  project: 'bg-[#482C04] text-[#FFCD05] ring-1 ring-[#714508]',
};

export const CategoryBadge: React.FC<{ category: NewsCategory }> = ({ category }) => {
  const { t } = useLanguage();
  const labelMap: Record<NewsCategory, string> = {
    news: t('catNews'),
    notice: t('catNotice'),
    tender: t('catTender'),
    project: t('catProject'),
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${STYLE_MAP[category]}`}
    >
      {labelMap[category]}
    </span>
  );
};
