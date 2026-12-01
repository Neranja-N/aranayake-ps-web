import React from 'react';
import type { NewsCategory } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';

const STYLE_MAP: Record<NewsCategory, string> = {
  news: 'bg-[#FDF8EE] text-[#714508] ring-1 ring-[#FFCD05]/60',
  notice: 'bg-amber-50 text-amber-900 ring-1 ring-amber-300',
  tender: 'bg-slate-900 text-[#FFCD05] ring-1 ring-slate-800',
  project: 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200',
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
