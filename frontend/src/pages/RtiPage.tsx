import React from 'react';
import { Download, Phone, Mail, Scale, ShieldCheck, Building } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { governanceData } from '../data/governance';

export const RtiPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const { informationOfficer, designatedOfficer, commission } = governanceData.rtiOfficers;

  return (
    <div>
      <PageHeader
        eyebrow="Act No. 12 of 2016"
        title={
          lang === 'si'
            ? '2016 අංක 12 දරන තොරතුරු දැනගැනීමේ අයිතිය (RTI)'
            : lang === 'ta'
            ? 'தகவல் அறியும் உரிமைச் சட்டம் (2016 ஆம் ஆண்டின் 12 ஆம் இலக்க)'
            : 'Right to Information Act No. 12 of 2016 (RTI)'
        }
        subtitle={
          lang === 'si'
            ? 'මහජනතාවට රාජ්‍ය තොරතුරු වෙත විනිවිදභාවයෙන් ප්‍රවේශ වීම සහ අභියාචනා ඉදිරිපත් කිරීම සඳහා අරණායක ප්‍රාදේශීය සභාවේ නිල RTI අංශය.'
            : 'Official transparency portal of Aranayake Pradeshiya Sabha enabling citizens to request public information and file appeals under the RTI Act.'
        }
        breadcrumbCurrent={t('navRti')}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {/* Download RTI-01 CTA Banner */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#111518] p-8 text-white md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FFCD05] uppercase mb-2">
              <ShieldCheck className="h-4 w-4" />
              RTI 01 Application Form
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {lang === 'si'
                ? 'තොරතුරු ලබා ගැනීමේ නිල අයදුම්පත (RTI 01)'
                : lang === 'ta'
                ? 'தகவல் கோரும் உத்தியோகபூர்வ விண்ணப்பம் (RTI 01)'
                : 'Download Official Information Request Form (RTI 01)'}
            </h2>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              {lang === 'si'
                ? 'ඔබට අවශ්‍ය තොරතුරු පැහැදිලිව සඳහන් කර ලිපියක් මගින් හෝ විද්‍යුත් තැපෑලෙන් තොරතුරු නිලධාරියා වෙත යොමු කළ හැකිය.'
                : 'Complete the RTI 01 form clearly specifying the requested records and submit by post, in person, or via email to the Information Officer.'}
            </p>
          </div>
          <a
            href="/assets/documents/rti-01-application.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#FFCD05] px-6 py-3.5 text-sm font-bold text-[#111518] hover:bg-[#F7B500] transition-colors"
          >
            <Download className="h-4 w-4" />
            {lang === 'si' ? 'RTI 01 බාගත කරන්න' : 'Download RTI 01 PDF'}
          </a>
        </div>

        {/* 3-Step Official RTI Hierarchy */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Step 1: Information Officer */}
          <div className="rounded-2xl bg-white p-6 ring-1 ring-[#EDEFF2] shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFCD05] text-xs font-extrabold text-[#111518]">
                01
              </span>
              <div className="mt-4 text-xs font-bold uppercase tracking-wider text-[#714508]">
                {lang === 'si' ? 'පළමු පියවර — තොරතුරු නිලධාරී' : 'Step 1 — Information Officer'}
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-[#111518]">
                {pick(informationOfficer.name)}
              </h3>
              <p className="mt-1 text-xs text-[#525C65]">{pick(informationOfficer.designation)}</p>
            </div>
            <div className="mt-6 space-y-2 border-t border-[#EDEFF2] pt-4 text-xs text-[#2E3840] tabular-nums">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#714508]" />
                <span>Tel / Fax: {informationOfficer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#714508]" />
                <span>{informationOfficer.email}</span>
              </div>
            </div>
          </div>

          {/* Step 2: Designated Officer */}
          <div className="rounded-2xl bg-white p-6 ring-1 ring-[#EDEFF2] shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111518] text-xs font-extrabold text-[#FFCD05]">
                02
              </span>
              <div className="mt-4 text-xs font-bold uppercase tracking-wider text-[#714508]">
                {lang === 'si' ? 'දෙවන පියවර — අභියාචනා (නම් කළ නිලධාරී)' : 'Step 2 — Appeals (Designated Officer)'}
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-[#111518]">
                {pick(designatedOfficer.name)}
              </h3>
              <p className="mt-1 text-xs text-[#525C65]">{pick(designatedOfficer.designation)}</p>
              <p className="mt-3 text-xs text-[#525C65]">
                {lang === 'si'
                  ? 'ලැබුණු තොරතුරු සම්බන්ධයෙන් සෑහීමකට පත් නොවන්නේ නම් RTI 10 අභියාචනා අයදුම්පත මගින් යොමු කරන්න.'
                  : 'If dissatisfied with the initial response, submit an internal appeal (Form RTI 10) to the Designated Officer.'}
              </p>
            </div>
            <div className="mt-6 space-y-2 border-t border-[#EDEFF2] pt-4 text-xs text-[#2E3840] tabular-nums">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#714508]" />
                <span>Tel / Fax: {designatedOfficer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#714508]" />
                <span>{designatedOfficer.email}</span>
              </div>
            </div>
          </div>

          {/* Step 3: RTI Commission */}
          <div className="rounded-2xl bg-[#FDF8EE] p-6 ring-1 ring-[#E8DACB] flex flex-col justify-between">
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#714508] text-xs font-extrabold text-white">
                03
              </span>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#714508]">
                <Scale className="h-3.5 w-3.5" />
                {lang === 'si' ? 'තෙවන පියවර — RTI කොමිෂන් සභාව' : 'Step 3 — RTI Commission'}
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-[#111518]">
                {pick(commission.name)}
              </h3>
              <p className="mt-2 text-xs text-[#525C65] leading-relaxed flex items-start gap-1.5">
                <Building className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#714508]" />
                <span>{pick(commission.address)}</span>
              </p>
            </div>
            <div className="mt-6 space-y-2 border-t border-[#E8DACB] pt-4 text-xs text-[#2E3840] tabular-nums">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#714508]" />
                <span>{commission.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#714508]" />
                <span>{commission.email}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
