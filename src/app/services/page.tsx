"use client";

import React from "react";
import { ArrowUpRight, CheckCircle2, Scale, ShieldCheck } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import { ADVISORY_SERVICES } from "@/data/servicesData";

const FEE_ROWS = [
  {
    aspect: { en: "Who Sets & Collects", ar: "الجهة المحددة والمحصّلة" },
    mm: {
      en: "Money Makers Egypt (independent facilitation intermediary)",
      ar: "موني ميكرز مصر (وسيط تسهيل تمويل مستقل)",
    },
    bank: {
      en: "The lending Egyptian bank exclusively",
      ar: "البنك المصري المانح للتمويل وحده",
    },
  },
  {
    aspect: { en: "What It Covers", ar: "ماذا تغطي؟" },
    mm: {
      en: "Consultation, eligibility audit, bank shortlisting, full dossier preparation, submission & follow-up",
      ar: "الاستشارة، فحص الجاهزية، ترشيح البنوك، تجهيز الملف المستندي، التقديم والمتابعة المستمرة",
    },
    bank: {
      en: "Loan principal interest rate, bank administrative fees, credit inquiry, valuation & mandatory insurance",
      ar: "سعر العائد (الفائدة)، المصاريف الإدارية للبنك، الاستعلام، التقييم والتأمين البنكي",
    },
  },
  {
    aspect: { en: "When It Is Agreed & Paid", ar: "التوقيت والشفافية" },
    mm: {
      en: "Success-based facilitation fee structure disclosed in writing upfront before engagement—zero hidden surprises",
      ar: "نموذج أتعاب قائم على الإنجاز يتم توضيحه والاتفاق عليه كتابياً قبل البدء بدون أي رسوم خفية",
    },
    bank: {
      en: "Per official bank contract schedule upon bank credit approval and disbursement",
      ar: "وفق عقد البنك الرسمي عند صدور الموافقة الائتمانية وصرف القرض",
    },
  },
  {
    aspect: { en: "Credit Approval Authority", ar: "سلطة قرار الموافقة" },
    mm: {
      en: "Advisory & facilitation only — never approves loans or guarantees bank outcomes",
      ar: "استشارة وتجهيز ومتابعة فقط — لا نمنح قروضاً ولا نضمن موافقة البنك",
    },
    bank: {
      en: "Sole authority over underwriting, interest rate, approved limit, and final decision under CBE rules",
      ar: "السلطة الحصرية للتقييم الائتماني وتحديد الفائدة والحد والقرار النهائي وفق البنك المركزي",
    },
  },
] as const;

export default function ServicesPage() {
  const { lang, openCaseModal, openCallbackModal } = useAtelier();

  return (
    <div className="bg-[#060605] pt-32 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Hero */}
        <div className="max-w-4xl border-b border-[#E6D3A3]/14 pb-10">
          <span className="inline-block rounded-full border border-[#D8B159]/35 bg-[#1B160E]/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E6D3A3]">
            {lang === "en" ? "5 INSTITUTIONAL ADVISORY SERVICES" : "5 خدمات استشارية مؤسسية"}
          </span>
          <h1 className="font-display mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[1.06] tracking-[-0.02em] text-[#F5F1E6]">
            {lang === "en" ? "FACILITATION SERVICES" : "خدمات تجهيز وتسهيل التمويل"}
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E6D3A3]/85">
            {lang === "en"
              ? "Not just paperwork—structured Cairo guidance from initial file review through Egyptian bank submission and follow-up."
              : "مش بس أوراق... إرشاد وتجهيز مؤسسي كامل من أول مراجعة للأهلية وحتى التقديم والمتابعة مع البنوك المصرية."}
          </p>
        </div>

        {/* 5 Visual Institutional Advisory Service Blocks */}
        <div className="mt-12 space-y-7">
          {ADVISORY_SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.number}
                className="grid items-stretch gap-6 overflow-hidden rounded-[30px] border border-[#E6D3A3]/14 bg-[#13110D] p-5 sm:p-8 lg:grid-cols-12"
              >
                <div
                  className={`overflow-hidden rounded-[22px] lg:col-span-5 aspect-[16/10] lg:aspect-auto ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div
                  className={`flex flex-col justify-between gap-6 lg:col-span-7 ${
                    reversed ? "lg:order-1 lg:pe-4" : "lg:ps-4"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold tracking-[0.2em] text-[#D8B159]">
                        {lang === "en" ? `SERVICE ${service.number}` : `الخدمة ${service.number}`}
                      </span>
                      <span className="rounded-full border border-[#D8B159]/35 bg-[#1B160E]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#E6D3A3]">
                        {lang === "en" ? "B2C & B2B" : "أفراد وشركات"}
                      </span>
                    </div>

                    <h2 className="font-display mt-3 text-2xl sm:text-3xl font-extrabold text-[#F5F1E6]">
                      {service.title[lang]}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#E6D3A3]/85">
                      {service.summary[lang]}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#F5F1E6]/90">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                          <span>{bullet[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openCallbackModal(service.caseId)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D8B159] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.08em] text-[#060605] hover:bg-[#E6D3A3] cursor-pointer transition-colors"
                    >
                      <span>{lang === "en" ? "Request This Service" : "اطلب هذه الخدمة"}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openCaseModal(service.caseId)}
                      className="min-h-[44px] rounded-full border border-[#E6D3A3]/25 px-5 py-3 text-xs font-bold text-[#E6D3A3] hover:border-[#D8B159] hover:text-[#D8B159] cursor-pointer transition-colors"
                    >
                      {lang === "en" ? "Sample Document Checklist" : "معاينة قائمة المستندات"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Success-Based Fee vs. Lender Bank Fee Comparison Table (Warm Cairo Travertine #F4EFE6) */}
        <section className="mt-20 overflow-hidden rounded-[34px] border border-[#544117]/18 bg-[#F4EFE6] p-6 sm:p-10 lg:p-12 text-[#0B0A08]">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B0A08]/12 pb-7 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#544117]">
                <Scale className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "FEE TRANSPARENCY MATRIX" : "شفافية الأتعاب والمصاريف"}
              </span>
              <h2 className="font-display mt-2 text-3xl sm:text-5xl font-extrabold text-[#0B0A08]">
                {lang === "en"
                  ? "Money Makers Service Fee vs. Bank Fees"
                  : "أتعاب خدمة موني ميكرز مقابل مصاريف البنك"}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#544117]">
              {lang === "en"
                ? "Clear distinction upfront—so you always know what you pay for facilitation versus what the lending bank charges."
                : "توضيح كامل ومسبق للفرق بين أتعاب تسهيل الملف وبين الفوائد والمصاريف التي يحصلها البنك المانح."}
            </p>
          </div>

          {/* Mobile (< 768px) Clean Stacked Comparison Cards — Zero Horizontal Scroll */}
          <div className="mt-7 space-y-4 md:hidden">
            {FEE_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-[#544117]/22 bg-[#EAE2D3]/75 shadow-[0_8px_24px_rgba(11,10,8,0.06)]"
              >
                <div className="border-b border-[#544117]/15 bg-[#0B0A08] px-4 py-3">
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#D8B159]">
                    {row.aspect[lang]}
                  </p>
                </div>

                <div className="divide-y divide-[#544117]/15">
                  <div className="bg-[#F4EFE6] p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#544117]">
                      {lang === "en"
                        ? "Money Makers Facilitation Fee"
                        : "أتعاب تسهيل موني ميكرز"}
                    </p>
                    <p className="mt-1.5 text-sm font-bold leading-relaxed text-[#0B0A08]">
                      {row.mm[lang]}
                    </p>
                  </div>

                  <div className="bg-[#EAE2D3]/65 p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#544117]/85">
                      {lang === "en"
                        ? "Lending Bank Fees & Interest"
                        : "مصاريف وفوائد البنك المانح"}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#403314]">
                      {row.bank[lang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop (>= 768px) Preserved Full Comparison Table */}
          <div className="mt-8 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] border-collapse text-start">
              <thead>
                <tr className="border-b-2 border-[#0B0A08]/15">
                  <th className="py-4 pe-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#544117]">
                    {lang === "en" ? "Comparison Factor" : "وجه المقارنة"}
                  </th>
                  <th className="py-4 px-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B0A08]">
                    {lang === "en" ? "Money Makers Facilitation Fee" : "أتعاب تسهيل موني ميكرز"}
                  </th>
                  <th className="py-4 ps-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#544117]">
                    {lang === "en" ? "Lending Bank Fees & Interest" : "مصاريف وفوائد البنك المانح"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B0A08]/10 text-sm">
                {FEE_ROWS.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-5 pe-4 font-bold text-[#0B0A08] align-top w-1/4">
                      {row.aspect[lang]}
                    </td>
                    <td className="py-5 px-4 text-[#0B0A08] font-semibold align-top bg-[#EAE2D3]/70 border-x border-[#D8B159]/30">
                      {row.mm[lang]}
                    </td>
                    <td className="py-5 ps-4 text-[#544117] align-top">
                      {row.bank[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#D8B159]/35 bg-[#0B0A08] p-5 text-xs sm:text-sm text-[#F5F1E6]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D8B159]" aria-hidden="true" />
            <p>
              {lang === "en"
                ? "Zero Hidden Obligations: All facilitation service terms, scope, and success-based fee milestones are explained clearly before you decide to work with Money Makers."
                : "بدون أي التزامات مخفية: يتم توضيح نطاق العمل ونموذج الأتعاب القائمة على الإنجاز بالكامل قبل اتخاذ قرارك بالتعاقد معنا."}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
