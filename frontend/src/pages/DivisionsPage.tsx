import React from 'react';
import { Link } from 'react-router-dom';
import {
  Droplets,
  Coins,
  HardHat,
  Building2,
  Calculator,
  CheckCircle2,
  Target,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { divisions } from '../data/divisions';
import { citizenServices } from '../data/services';

const ICONS = {
  droplets: Droplets,
  coins: Coins,
  'hard-hat': HardHat,
  building: Building2,
  calculator: Calculator,
};

export const DivisionsPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('siteName')}
        title={t('divisionsTitle')}
        subtitle={t('divisionsSubtitle')}
        breadcrumbCurrent={t('navDivisions')}
      />

      {/* Sticky Quick Jump Pills */}
      <div className="border-b border-[#EDEFF2] bg-white/90 backdrop-blur-xs sticky top-[104px] z-30">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {divisions.map((d) => (
            <a
              key={d.id}
              href={`#${d.slug}`}
              className="shrink-0 rounded-full bg-[#F9FAFB] px-4 py-1.5 text-xs font-bold text-[#2E3840] ring-1 ring-[#EDEFF2] hover:bg-[#FFCD05] hover:text-[#111518] hover:ring-[#FFCD05] transition-colors"
            >
              {pick(d.name)}
            </a>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {divisions.map((div) => {
          const Icon = ICONS[div.icon];
          const relatedServices = citizenServices.filter((s) => s.divisionSlug === div.slug);

          return (
            <article
              key={div.id}
              id={div.slug}
              className="scroll-mt-40 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#EDEFF2]"
            >
              <div className="bg-heritage-wash border-b border-[#E8DACB] px-6 py-6 sm:px-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111518] text-[#FFCD05] shrink-0">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#111518]">
                      {pick(div.name)}
                    </h2>
                    <p className="mt-1 text-sm text-[#525C65]">{pick(div.shortDesc)}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-6">
                  {/* Goal Box */}
                  <div className="rounded-2xl bg-[#FDF8EE] p-5 ring-1 ring-[#FFCD05]/40">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#714508]">
                      <Target className="h-4 w-4" />
                      {lang === 'si' ? 'අංශයේ ඉලක්කය' : lang === 'ta' ? 'பிரிவின் இலக்கு' : 'Division Goal'}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#111518] leading-relaxed">
                      {pick(div.goal)}
                    </p>
                  </div>

                  {/* Objectives */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#687279] mb-3">
                      {lang === 'si' ? 'ප්‍රධාන අරමුණු සහ කාර්යභාරය' : lang === 'ta' ? 'முக்கிய நோக்கங்கள்' : 'Key Objectives'}
                    </h3>
                    <ul className="space-y-2.5">
                      {div.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#2E3840]">
                          <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-[#714508]" />
                          <span>{pick(obj)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {div.keyFunctions && (
                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      {div.keyFunctions.map((fn, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs font-bold text-[#111518] ring-1 ring-[#EDEFF2]"
                        >
                          {pick(fn)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Linked Citizen Services */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-[#F9FAFB] p-5 ring-1 ring-[#EDEFF2] h-full">
                    <h3 className="text-sm font-bold text-[#111518] mb-3">
                      {lang === 'si' ? 'මෙම අංශයේ පුරවැසි සේවාවන්' : lang === 'ta' ? 'தொடர்புடைய சேவைகள்' : 'Citizen Services Under This Division'}
                    </h3>
                    {relatedServices.length > 0 ? (
                      <div className="space-y-2.5">
                        {relatedServices.map((svc) => (
                          <Link
                            key={svc.id}
                            to={`/services?division=${div.slug}`}
                            className="flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-[#111518] ring-1 ring-[#EDEFF2] hover:ring-[#FFCD05] hover:text-[#714508] transition-all"
                          >
                            <span>{pick(svc.title)}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#714508]" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#525C65] leading-relaxed">
                        {lang === 'si'
                          ? 'මූල්‍ය කළමනාකරණය, සැපයුම්කරු ලියාපදිංචිය, ප්‍රසම්පාදන සහ විගණන සේවා සඳහා ප්‍රධාන කාර්යාලය අමතන්න.'
                          : 'Handles council budgeting, procurement, supplier registration, and statutory financial reporting.'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
