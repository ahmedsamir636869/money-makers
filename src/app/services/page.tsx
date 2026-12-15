"use client";

import React from "react";
import { ArrowUpRight, CheckCircle2, Scale, ShieldCheck } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import { ADVISORY_SERVICES } from "@/data/servicesData";

const FEE_ROWS = [
  {
    aspect: { en: "Who Sets & Collects", ar: "مين بيحدد وبيحصّل الرسوم؟" },
    mm: {
      en: "Money Makers Egypt, an independent financing facilitation company.",
      ar: "الشركة باعتبارها جهة مستقلة لتسهيل إجراءات التمويل.",
    },
    bank: {
      en: "The lending bank sets and collects its own charges.",
      ar: "البنك المموّل هو المسؤول عن تحديد وتحصيل الرسوم الخاصة به.",
    },
  },
  {
    aspect: { en: "What It Covers", ar: "الأتعاب والرسوم بتغطي إيه؟" },
    mm: {
      en: "Consultation, eligibility review, bank program matching, document preparation, submission coordination and follow-up.",
      ar: "الاستشارة، وتقييم الأهلية، وتحديد البرامج البنكية، وتجهيز المستندات، وتنسيق التقديم والمتابعة.",
    },
    bank: {
      en: "Interest, applicable administrative charges, credit inquiries, valuation and insurance where required.",
      ar: "الفوائد والمصاريف الإدارية المطبقة والاستعلام الائتماني والتقييم والتأمين عند الحاجة.",
    },
  },
  {
    aspect: { en: "When It Is Agreed & Paid", ar: "إمتى بيتم الاتفاق والدفع؟" },
    mm: {
      en: "The service scope, success-based fee terms and payment milestones are explained in writing before engagement. No administrative fees are collected before engagement begins.",
      ar: "بنوضح نطاق الخدمة وشروط الأتعاب المرتبطة بنجاح الخدمة ومراحل السداد كتابةً قبل بدء التعامل. الشركة لا تحصل على أي مصاريف إدارية قبل بدء التعامل.",
    },
    bank: {
      en: "Charges and payment dates follow the official bank terms and applicable contract.",
      ar: "الرسوم ومواعيد سدادها بتتحدد وفقًا للشروط الرسمية للبنك والعقد المطبق.",
    },
  },
  {
    aspect: {
      en: "Credit Approval Authority",
      ar: "مين صاحب قرار الموافقة على التمويل؟",
    },
    mm: {
      en: "Advisory and facilitation only. We do not approve loans or guarantee approval.",
      ar: "دورنا استشاري وتسهيل الإجراءات فقط، ومش بنصدر قرارات الموافقة على القروض أو نضمنها.",
    },
    bank: {
      en: "The lending bank independently determines eligibility, financing amount, interest rate and final approval under applicable regulations.",
      ar: "البنك المموّل هو المسؤول عن تحديد الأهلية ومبلغ التمويل وسعر الفائدة وقرار الموافقة النهائي وفقًا للقواعد المطبقة.",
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
          <span className="inline-block rounded-full border border-[#D8B159]/35 bg-[#1B160E]/90 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#E6D3A3]">
            {lang === "en"
              ? "5 BANK FINANCING FACILITATION SERVICES"
              : "٥ خدمات لتسهيل إجراءات التمويل البنكي"}
          </span>
          <h1 className="font-display mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-[-0.02em] text-[#F5F1E6]">
            {lang === "en"
              ? "Support at Every Step of Your Financing Application"
              : "معاك في كل خطوة من خطوات التقديم على التمويل"}
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E6D3A3]/85">
            {lang === "en"
              ? "From reviewing your eligibility to preparing your documents, submitting your application and following up with the bank, we help you navigate the financing process with clarity."
              : "من مراجعة حالتك وتجهيز أوراقك، لحد تقديم الطلب ومتابعته مع البنك، بنساعدك تفهم الإجراءات وتعرف المطلوب منك في كل مرحلة."}
          </p>
        </div>

        {/* 5 Visual Facilitation Service Blocks */}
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
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold tracking-[0.14em] text-[#D8B159]">
                        {lang === "en"
                          ? `SERVICE ${service.number}`
                          : `الخدمة ${service.arNumber}`}
                      </span>
                      <span className="rounded-full border border-[#D8B159]/35 bg-[#1B160E]/90 px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-[#E6D3A3]">
                        {lang === "en" ? "INDIVIDUALS & BUSINESSES" : "أفراد وشركات"}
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
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D8B159] px-5 py-3 text-xs font-extrabold tracking-[0.04em] text-[#060605] hover:bg-[#E6D3A3] cursor-pointer transition-colors"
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

        {/* Fee Transparency Comparison Matrix (Warm Cairo Travertine #F4EFE6) */}
        <section className="mt-20 overflow-hidden rounded-[34px] border border-[#544117]/18 bg-[#F4EFE6] p-6 sm:p-10 lg:p-12 text-[#0B0A08]">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B0A08]/12 pb-7 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-[#544117]">
                <Scale className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "FEE TRANSPARENCY" : "شفافية الأتعاب والرسوم"}
              </span>
              <h2 className="font-display mt-2 text-3xl sm:text-5xl font-extrabold text-[#0B0A08]">
                {lang === "en"
                  ? "Money Makers Service Fees vs. Bank Charges"
                  : "الفرق بين أتعاب Money Makers ورسوم البنك"}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#544117]">
              {lang === "en"
                ? "Understand the difference between our facilitation fees and the charges set by the lending bank before you proceed."
                : "اعرف الفرق بين أتعاب خدمات تسهيل التمويل اللي بنقدمها والرسوم اللي بيحددها البنك قبل ما تبدأ الإجراءات."}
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
                  <p className="text-xs font-extrabold tracking-[0.06em] text-[#D8B159]">
                    {row.aspect[lang]}
                  </p>
                </div>

                <div className="divide-y divide-[#544117]/15">
                  <div className="bg-[#F4EFE6] p-4">
                    <p className="text-[11px] font-extrabold tracking-[0.06em] text-[#544117]">
                      {lang === "en"
                        ? "Money Makers Facilitation Fees"
                        : "أتعاب Money Makers"}
                    </p>
                    <p className="mt-1.5 text-sm font-bold leading-relaxed text-[#0B0A08]">
                      {row.mm[lang]}
                    </p>
                  </div>

                  <div className="bg-[#EAE2D3]/65 p-4">
                    <p className="text-[11px] font-extrabold tracking-[0.06em] text-[#544117]/85">
                      {lang === "en"
                        ? "Bank Fees & Interest"
                        : "رسوم وفوائد البنك"}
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
                  <th className="py-4 pe-4 text-xs font-extrabold tracking-[0.08em] text-[#544117]">
                    {lang === "en" ? "COMPARISON FACTOR" : "وجه المقارنة"}
                  </th>
                  <th className="py-4 px-4 text-xs font-extrabold tracking-[0.08em] text-[#0B0A08]">
                    {lang === "en"
                      ? "MONEY MAKERS FACILITATION FEES"
                      : "أتعاب Money Makers"}
                  </th>
                  <th className="py-4 ps-4 text-xs font-extrabold tracking-[0.08em] text-[#544117]">
                    {lang === "en"
                      ? "BANK FEES & INTEREST"
                      : "رسوم وفوائد البنك"}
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
            <div className="space-y-1">
              <p className="font-bold text-[#D8B159]">
                {lang === "en"
                  ? "Clear Terms Before You Proceed"
                  : "شروط واضحة قبل بدء التعامل"}
              </p>
              <p className="leading-relaxed text-[#F5F1E6]/88">
                {lang === "en"
                  ? "We explain the scope of our services, applicable fees and payment conditions before you decide to engage Money Makers. All payments to Money Makers are handled exclusively through the company's accounts department."
                  : "بنوضحلك نطاق خدماتنا والأتعاب المطبقة وشروط السداد قبل ما تقرر تبدأ التعامل مع Money Makers. أي تعامل مالي مع الشركة بيتم حصريًا من خلال إدارة حسابات الشركة."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
