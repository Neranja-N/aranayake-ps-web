import React, { useState } from 'react';
import { Award, MapPin, Users, Building2, ZoomIn, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { siteConfig } from '../data/siteConfig';
import { governanceData } from '../data/governance';

export const AboutPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [zoomImg, setZoomImg] = useState<{ src: string; alt: string } | null>(null);

  const historyParagraphs = governanceData.history[lang] || governanceData.history.si;

  return (
    <div>
      <PageHeader
        eyebrow={t('siteProvince')}
        title={t('navAbout')}
        subtitle={pick(siteConfig.mission)}
        breadcrumbCurrent={t('navAbout')}
      />

      {/* Vision & Mission Band */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-[#111518] p-8 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-[#FFCD05]">
              {t('visionLabel')}
            </div>
            <p className="mt-3 text-xl font-extrabold leading-snug">
              {pick(siteConfig.vision)}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 ring-1 ring-[#EDEFF2] shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#714508]">
              {t('missionLabel')}
            </div>
            <p className="mt-3 text-base text-[#2E3840] leading-relaxed">
              {pick(siteConfig.mission)}
            </p>
          </div>
        </div>
      </section>

      {/* Institutional History */}
      <section className="bg-white border-y border-[#EDEFF2] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#714508]">
                <Building2 className="h-4 w-4" />
                {lang === 'si' ? 'ආයතනික ඉතිහාසය' : lang === 'ta' ? 'நிறுவன வரலாறு' : 'Institutional History (Since 1988)'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111518]">
                {t('siteName')}
              </h2>
              {historyParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#525C65] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl ring-1 ring-[#EDEFF2] shadow-md">
                <img
                  src="/assets/images/sabha-heritage.jpg"
                  alt="Aranayake Pradeshiya Sabha"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Council Area Map & Organizational Structure */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Jurisdiction Map */}
          <div className="rounded-2xl bg-white p-6 ring-1 ring-[#EDEFF2] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#714508]" />
                <h2 className="text-lg font-bold text-[#111518]">
                  {lang === 'si' ? 'බල ප්‍රදේශය (වර්ග කි.මී. 118.84)' : lang === 'ta' ? 'அதிகாரப் பிரதேச வரைபடம் (118.84 ச.கி.மீ)' : 'Council Jurisdiction Map (118.84 km²)'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setZoomImg({
                    src: '/assets/images/council-area-map.jpg',
                    alt: 'Aranayake Pradeshiya Sabha Jurisdiction Map',
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#FDF8EE] px-2.5 py-1.5 text-xs font-bold text-[#714508] hover:bg-[#FFCD05] hover:text-[#111518] cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                {lang === 'si' ? 'විශාල කරන්න' : 'Zoom'}
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#EDEFF2] bg-[#F9FAFB]">
              <img
                src="/assets/images/council-area-map.jpg"
                alt="Aranayake Council Area Map"
                loading="lazy"
                className="w-full h-72 object-contain"
              />
            </div>
          </div>

          {/* Org Structure */}
          <div className="rounded-2xl bg-white p-6 ring-1 ring-[#EDEFF2] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#714508]" />
                <h2 className="text-lg font-bold text-[#111518]">
                  {lang === 'si' ? 'සංවිධාන ව්‍යුහය' : lang === 'ta' ? 'நிறுவன அமைப்பு' : 'Organizational Structure'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setZoomImg({
                    src: '/assets/images/org-structure.png',
                    alt: 'Aranayake Pradeshiya Sabha Organizational Chart',
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#FDF8EE] px-2.5 py-1.5 text-xs font-bold text-[#714508] hover:bg-[#FFCD05] hover:text-[#111518] cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                {lang === 'si' ? 'විශාල කරන්න' : 'Zoom'}
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#EDEFF2] bg-[#F9FAFB]">
              <img
                src="/assets/images/org-structure.png"
                alt="Organizational Structure"
                loading="lazy"
                className="w-full h-72 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Achievements + Staff Cadre */}
      <section className="bg-heritage-wash border-t border-[#E8DACB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Achievements */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#714508] mb-2">
              <Award className="h-4 w-4" />
              {lang === 'si' ? 'ජයග්‍රහණ සහ සම්මාන' : lang === 'ta' ? 'விருதுகள் & சாதனைகள்' : 'Awards & Recognition'}
            </div>
            <h2 className="text-2xl font-extrabold text-[#111518] mb-6">
              {lang === 'si' ? 'පළාත් හා ජාතික මට්ටමේ විශිෂ්ටත්වය' : lang === 'ta' ? 'மாகாண & தேசிய அங்கீகாரம்' : 'Provincial & National Excellence'}
            </h2>
            <div className="space-y-3">
              {governanceData.achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 rounded-xl bg-white p-4 ring-1 ring-[#E8DACB]"
                >
                  <span className="shrink-0 rounded-lg bg-[#FFCD05] px-2.5 py-1 text-xs font-extrabold text-[#111518] tabular-nums">
                    {item.year}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111518]">{pick(item.award)}</p>
                    <span className="text-[11px] font-medium text-[#714508] uppercase">
                      {item.level === 'national'
                        ? lang === 'si' ? 'ජාතික මට්ටම' : 'National Award'
                        : lang === 'si' ? 'සබරගමුව පළාත් මට්ටම' : 'Sabaragamuwa Provincial Award'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Staff Cadre Table */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#714508] mb-2">
              <Users className="h-4 w-4" />
              {lang === 'si' ? 'කාර්ය මණ්ඩලය' : lang === 'ta' ? 'பணியாளர் விபரம்' : 'Staff Cadre'}
            </div>
            <h2 className="text-2xl font-extrabold text-[#111518] mb-6">
              {lang === 'si' ? 'අනුමත කාර්ය මණ්ඩල ව්‍යුහය' : lang === 'ta' ? 'பணியாளர் எண்ணிக்கை' : 'Council Workforce Summary'}
            </h2>
            <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#E8DACB]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111518] text-white text-xs">
                  <tr>
                    <th className="px-4 py-3 font-semibold">
                      {lang === 'si' ? 'තනතුර' : lang === 'ta' ? 'பதவி' : 'Designation'}
                    </th>
                    <th className="px-4 py-3 text-right font-semibold">
                      {lang === 'si' ? 'සංඛ්‍යාව' : lang === 'ta' ? 'எண்ணிக்கை' : 'Staff'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDEFF2]">
                  {governanceData.staffCadre.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FDFCFB]">
                      <td className="px-4 py-2.5 text-xs sm:text-sm text-[#2E3840]">{pick(row.role)}</td>
                      <td className="px-4 py-2.5 text-right font-bold text-[#111518] tabular-nums">
                        {String(row.count).padStart(2, '0')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Map / Org Chart */}
      {zoomImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setZoomImg(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-white p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomImg(null)}
              className="absolute right-4 top-4 rounded-full bg-[#111518] p-2 text-white hover:bg-[#714508] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={zoomImg.src} alt={zoomImg.alt} className="max-h-[82vh] w-auto object-contain" />
          </div>
        </div>
      )}
    </div>
  );
};
