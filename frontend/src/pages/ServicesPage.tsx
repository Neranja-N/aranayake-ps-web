import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Download,
  CreditCard,
  ChevronDown,
  ChevronUp,
  FileCheck,
  Scale,
  BadgeDollarSign,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { citizenServices } from '../data/services';
import { divisions } from '../data/divisions';

export const ServicesPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedDiv, setSelectedDiv] = useState(searchParams.get('division') || 'all');
  const [expandedId, setExpandedId] = useState<string | null>(citizenServices[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return citizenServices.filter((svc) => {
      const divOk = selectedDiv === 'all' || svc.divisionSlug === selectedDiv;
      const qOk =
        !q ||
        svc.title.si.toLowerCase().includes(q) ||
        svc.title.en.toLowerCase().includes(q) ||
        svc.title.ta.toLowerCase().includes(q) ||
        svc.summary.si.toLowerCase().includes(q) ||
        svc.summary.en.toLowerCase().includes(q);
      return divOk && qOk;
    });
  }, [query, selectedDiv]);

  const handleDivChange = (slug: string) => {
    setSelectedDiv(slug);
    if (slug === 'all') {
      searchParams.delete('division');
    } else {
      searchParams.set('division', slug);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div>
      <PageHeader
        eyebrow={t('siteName')}
        title={lang === 'si' ? 'පුරවැසි සේවා නාමාවලිය' : lang === 'ta' ? 'பொதுமக்கள் சேவை விபரம்' : 'Citizen Services Directory'}
        subtitle={
          lang === 'si'
            ? 'බලපත්‍ර, බදු ගෙවීම්, ගොඩනැගිලි සැලසුම් සහ මහජන සේවා සඳහා නීතිමය පදනම, අවශ්‍ය ලියකියවිලි සහ ගාස්තු විස්තර.'
            : lang === 'ta'
            ? 'அனுமதிப்பத்திரங்கள், வரிகள், கட்டிடத் திட்டங்கள் மற்றும் பொதுச் சேவைகளுக்கான முழுமையான வழிகாட்டி.'
            : 'Complete legal authority, eligibility, fee schedules, required documents, and downloadable forms for Aranayake PS services.'
        }
        breadcrumbCurrent={t('navServices')}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search & Division Filters */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687279]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full rounded-xl border border-[#EDEFF2] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111518] focus:border-[#FFCD05] focus:outline-none focus:ring-2 focus:ring-[#FFCD05]/30"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleDivChange('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedDiv === 'all'
                  ? 'bg-[#111518] text-[#FFCD05]'
                  : 'bg-white text-[#525C65] ring-1 ring-[#EDEFF2] hover:bg-[#FDF8EE]'
              }`}
            >
              {t('catAll')} ({citizenServices.length})
            </button>
            {divisions
              .filter((d) => citizenServices.some((s) => s.divisionSlug === d.slug))
              .map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => handleDivChange(div.slug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    selectedDiv === div.slug
                      ? 'bg-[#FFCD05] text-[#111518]'
                      : 'bg-white text-[#525C65] ring-1 ring-[#EDEFF2] hover:bg-[#FDF8EE]'
                  }`}
                >
                  {pick(div.name)}
                </button>
              ))}
          </div>
        </div>

        {/* Service Accordion Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center ring-1 ring-[#EDEFF2] text-sm text-[#525C65]">
            {t('noResults')}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((svc) => {
              const isOpen = expandedId === svc.id;
              const divObj = divisions.find((d) => d.slug === svc.divisionSlug);

              return (
                <div
                  key={svc.id}
                  className={`overflow-hidden rounded-2xl bg-white transition-all ring-1 ${
                    isOpen ? 'ring-[#FFCD05] shadow-md' : 'ring-[#EDEFF2] hover:ring-[#E8DACB]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : svc.id)}
                    className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {divObj && (
                          <span className="rounded-md bg-[#FDF8EE] px-2.5 py-0.5 text-[11px] font-bold text-[#714508]">
                            {pick(divObj.name)}
                          </span>
                        )}
                        {svc.onlinePaySupported && (
                          <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                            eLG Online Pay
                          </span>
                        )}
                      </div>
                      <h2 className="text-base sm:text-lg font-extrabold text-[#111518]">
                        {pick(svc.title)}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#525C65] max-w-3xl">
                        {pick(svc.summary)}
                      </p>
                    </div>
                    <span className="mt-1 shrink-0 rounded-full bg-[#F9FAFB] p-2 text-[#525C65]">
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#EDEFF2] bg-[#FDFCFB] px-5 py-6 sm:px-6 space-y-5">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="rounded-xl bg-white p-4 ring-1 ring-[#EDEFF2]">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#714508] mb-1.5">
                            <Scale className="h-3.5 w-3.5" />
                            {lang === 'si' ? 'නීතිමය අධිකාරිය' : lang === 'ta' ? 'சட்ட அதிகாரம்' : 'Legal Authority'}
                          </div>
                          <p className="text-xs text-[#2E3840] leading-relaxed">
                            {pick(svc.legalAuthority)}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-4 ring-1 ring-[#EDEFF2]">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#714508] mb-1.5">
                            <UserCheck className="h-3.5 w-3.5" />
                            {lang === 'si' ? 'සුදුසුකම්' : lang === 'ta' ? 'தகுதி' : 'Eligibility'}
                          </div>
                          <p className="text-xs text-[#2E3840] leading-relaxed">
                            {pick(svc.eligibility)}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white p-4 ring-1 ring-[#EDEFF2]">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#714508] mb-1.5">
                            <BadgeDollarSign className="h-3.5 w-3.5" />
                            {lang === 'si' ? 'ගාස්තු සහ වට්ටම්' : lang === 'ta' ? 'கட்டண விபரம்' : 'Fees & Discounts'}
                          </div>
                          <p className="text-xs text-[#2E3840] leading-relaxed">
                            {pick(svc.feeSummary)}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-white p-4 ring-1 ring-[#EDEFF2]">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#111518] mb-2">
                          <FileCheck className="h-4 w-4 text-[#714508]" />
                          {lang === 'si' ? 'ඉදිරිපත් කළ යුතු ලේඛන' : lang === 'ta' ? 'சமர்ப்பிக்க வேண்டிய ஆவணங்கள்' : 'Required Documents'}
                        </div>
                        <ul className="list-disc pl-5 space-y-1 text-xs text-[#2E3840]">
                          {svc.requiredDocs.map((doc, i) => (
                            <li key={i}>{pick(doc)}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {svc.downloadUrl && (
                          <a
                            href={svc.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="inline-flex items-center gap-2 rounded-xl bg-[#111518] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#20282E] transition-colors"
                          >
                            <Download className="h-4 w-4 text-[#FFCD05]" />
                            {t('downloadPdf')}
                          </a>
                        )}
                        {svc.onlinePaySupported && (
                          <Link
                            to="/pay-online"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#FFCD05] px-4 py-2.5 text-xs font-bold text-[#111518] hover:bg-[#F7B500] transition-colors"
                          >
                            <CreditCard className="h-4 w-4" />
                            {t('payOnline')}
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
