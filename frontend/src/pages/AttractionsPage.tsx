import React from 'react';
import { Mountain, Calendar, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { attractions } from '../data/attractions';

export const AttractionsPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('siteProvince')}
        title={t('discoverTitle')}
        subtitle={t('discoverSubtitle')}
        breadcrumbCurrent={t('navAttractions')}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {attractions.map((place, idx) => (
          <article
            key={place.id}
            id={place.slug}
            className="scroll-mt-32 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#EDEFF2] grid grid-cols-1 lg:grid-cols-12"
          >
            <div
              className={`lg:col-span-5 relative min-h-[280px] bg-[#111518] ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <img
                src={place.image}
                alt={pick(place.name)}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#714508] mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF8EE] px-3 py-1 ring-1 ring-[#FFCD05]/50">
                  <Mountain className="h-3.5 w-3.5" />
                  {pick(place.elevationOrDistance)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9FAFB] px-3 py-1 text-[#525C65] ring-1 ring-[#EDEFF2]">
                  <Calendar className="h-3.5 w-3.5 text-[#714508]" />
                  {lang === 'si' ? 'සුදුසු කාලය: ' : 'Best Time: '}
                  {pick(place.bestTime)}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111518]">
                {pick(place.name)}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#714508]">
                {pick(place.subtitle)}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#525C65] leading-relaxed">
                {pick(place.summary)}
              </p>

              <ul className="mt-6 space-y-2 border-t border-[#EDEFF2] pt-5">
                {place.highlights.map((hl, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2E3840]">
                    <CheckCircle2 className="h-4 w-4 text-[#714508] shrink-0" />
                    <span>{pick(hl)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
