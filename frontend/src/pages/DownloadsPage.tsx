import React, { useMemo, useState } from 'react';
import { FileText, Download, Search, BookOpen } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { officialDocuments } from '../data/documents';
import type { OfficialDocument } from '../types';

type DocCat = 'all' | OfficialDocument['category'];

export const DownloadsPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [cat, setCat] = useState<DocCat>('all');
  const [query, setQuery] = useState('');

  const tabs: { id: DocCat; label: { si: string; en: string; ta: string } }[] = [
    { id: 'all', label: { si: 'සියලු ලේඛන', en: 'All Documents', ta: 'அனைத்து ஆவணங்கள்' } },
    { id: 'application', label: { si: 'අයදුම්පත්‍ර (PDF)', en: 'Application Forms', ta: 'விண்ணப்பப் படிவங்கள்' } },
    { id: 'rti', label: { si: 'RTI පෝරම', en: 'RTI Forms', ta: 'RTI படிவங்கள்' } },
    { id: 'report', label: { si: 'සභා වාර්තා', en: 'Council Reports', ta: 'சபை அறிக்கைகள்' } },
    { id: 'act', label: { si: 'අණපනත්', en: 'Acts & Rules', ta: 'சட்டங்கள் & விதிகள்' } },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return officialDocuments.filter((d) => {
      const catOk = cat === 'all' || d.category === cat;
      const qOk =
        !q ||
        d.title.si.toLowerCase().includes(q) ||
        d.title.en.toLowerCase().includes(q) ||
        d.title.ta.toLowerCase().includes(q) ||
        d.description.si.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cat, query]);

  return (
    <div>
      <PageHeader
        eyebrow={t('siteName')}
        title={lang === 'si' ? 'අයදුම්පත්‍ර, වාර්තා සහ අණපනත්' : lang === 'ta' ? 'விண்ணப்பங்கள், அறிக்கைகள் & சட்டங்கள்' : 'Official Downloads & Public Records'}
        subtitle={
          lang === 'si'
            ? 'පදිංචිකරුවන් සහ ව්‍යාපාර සඳහා අත්‍යවශ්‍ය නිල PDF අයදුම්පත්, සභා වාර්තා සහ පළාත් පාලන අණපනත්.'
            : 'Verified downloadable PDF application forms, financial transparency reports, and statutory local government Acts.'
        }
        breadcrumbCurrent={t('navDownloads')}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCat(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  cat === tab.id
                    ? 'bg-[#111518] text-[#FFCD05]'
                    : 'bg-white text-[#525C65] ring-1 ring-[#EDEFF2] hover:bg-[#FDF8EE]'
                }`}
              >
                {pick(tab.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687279]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'si' ? 'ලේඛනයක් සොයන්න...' : 'Filter documents...'}
              className="w-full rounded-xl border border-[#EDEFF2] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#FFCD05] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 ring-1 ring-[#EDEFF2] hover:ring-[#FFCD05] hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508]">
                    {doc.fileUrl ? <FileText className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                  </div>
                  {doc.year && (
                    <span className="rounded-md bg-[#F9FAFB] px-2.5 py-0.5 text-xs font-bold text-[#525C65] tabular-nums ring-1 ring-[#EDEFF2]">
                      {doc.year}
                    </span>
                  )}
                </div>
                <h2 className="text-base font-bold text-[#111518]">{pick(doc.title)}</h2>
                <p className="mt-2 text-xs text-[#525C65] leading-relaxed">
                  {pick(doc.description)}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EDEFF2]">
                {doc.fileUrl ? (
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFCD05] px-4 py-2.5 text-xs font-bold text-[#111518] hover:bg-[#F7B500] transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    {t('downloadPdf')}
                  </a>
                ) : (
                  <div className="text-center text-xs font-semibold text-[#714508] bg-[#FDF8EE] rounded-xl py-2.5 px-3">
                    {lang === 'si'
                      ? 'කාර්යාලයේදී හෝ RTI හරහා ලබාගත හැක'
                      : 'Available at Council Office / via RTI'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
