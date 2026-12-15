"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Building2, FileText, User } from "lucide-react";
import { SPECIALTIES, type BuyerPersona } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

type FilterMode = "ALL" | "B2C" | "B2B";

const SOLUTIONS_BORROWER_PROFILES: BuyerPersona[] = [
  {
    id: "salaried-employees",
    number: "01",
    segment: "B2C",
    title: { en: "Salaried Employees", ar: "الموظفين" },
    need: {
      en: "Prepare salary and employment documents and understand how existing obligations affect eligibility.",
      ar: "اعرف مستندات إثبات الدخل والعمل وتأثير التزاماتك الحالية على إمكانية التمويل.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "professionals-self-employed",
    number: "02",
    segment: "B2C",
    title: {
      en: "Professionals & Self-Employed",
      ar: "أصحاب المهن والأعمال الحرة",
    },
    need: {
      en: "Identify acceptable income documentation for your profession or independent business.",
      ar: "اعرف طرق إثبات الدخل والمستندات المناسبة لطبيعة شغلك.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "credit-card-holders",
    number: "03",
    segment: "B2C",
    title: { en: "Credit Card Holders", ar: "حاملي الكروت الائتمانية" },
    need: {
      en: "Explore financing based on your credit card, credit history and applicable bank requirements.",
      ar: "اعرف خيارات التمويل بناءً على الكارت الائتماني وتاريخك الائتماني وشروط البنك.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "existing-borrowers",
    number: "04",
    segment: "B2C",
    title: { en: "Existing Borrowers", ar: "أصحاب القروض القائمة" },
    need: {
      en: "Understand loan buyout and additional financing options based on your outstanding obligations.",
      ar: "اعرف خيارات شراء المديونية والتمويل الإضافي حسب التزاماتك الحالية.",
    },
    specialtyId: "personal-buyout-self-employed",
  },
  {
    id: "property-owners-liquidity",
    number: "05",
    segment: "B2C",
    title: {
      en: "Property Owners Seeking Liquidity",
      ar: "أصحاب العقارات الباحثين عن سيولة",
    },
    need: {
      en: "Explore financing based on existing property ownership and the applicable bank program.",
      ar: "اعرف خيارات التمويل بناءً على ملكية عقار قائم، حسب البرامج البنكية المتاحة.",
    },
    specialtyId: "home-mortgage",
  },
  {
    id: "vehicle-education-property-buyers",
    number: "06",
    segment: "B2C",
    title: {
      en: "Vehicle, Education & Property Buyers",
      ar: "الراغبين في تمويل سيارة أو تعليم أو عقار",
    },
    need: {
      en: "Explore bank programs for vehicle purchases, tuition or residential needs.",
      ar: "اعرف البرامج البنكية المتاحة لشراء سيارة أو تغطية مصروفات التعليم أو الاحتياجات السكنية.",
    },
    specialtyId: "auto-financing",
  },
  {
    id: "working-capital-companies",
    number: "07",
    segment: "B2B",
    title: {
      en: "Businesses Seeking Working Capital",
      ar: "الشركات اللي محتاجة رأس مال عامل",
    },
    need: {
      en: "Prepare financing applications for inventory, operating expenses and supplier payments.",
      ar: "جهّز طلب التمويل لتغطية احتياجات المخزون والموردين والمصروفات التشغيلية.",
    },
    specialtyId: "trade-working-capital",
  },
  {
    id: "machinery-equipment-businesses",
    number: "08",
    segment: "B2B",
    title: {
      en: "Businesses Financing Machinery & Equipment",
      ar: "الشركات اللي محتاجة تمويل معدات وماكينات",
    },
    need: {
      en: "Organize equipment quotations and business documentation for bank review.",
      ar: "جهّز عروض أسعار المعدات ومستندات الشركة لدراسة طلب التمويل.",
    },
    specialtyId: "industrial-machinery-restructuring",
  },
  {
    id: "expansion-businesses",
    number: "09",
    segment: "B2B",
    title: {
      en: "Businesses Planning Expansion",
      ar: "الشركات اللي بتخطط للتوسع",
    },
    need: {
      en: "Prepare financial statements and expansion plans to support a financing application.",
      ar: "جهّز القوائم المالية وخطط التوسع لدعم طلب التمويل البنكي.",
    },
    specialtyId: "corporate-sme-expansion",
  },
  {
    id: "collection-gap-businesses",
    number: "10",
    segment: "B2B",
    title: {
      en: "Businesses Facing Collection Gaps",
      ar: "الشركات اللي بتواجه تأخر في التحصيل",
    },
    need: {
      en: "Explore short-term financing options to address gaps between collections and payments.",
      ar: "اعرف خيارات التمويل قصير الأجل لتغطية الفجوة بين التحصيل والمدفوعات.",
    },
    specialtyId: "trade-working-capital",
  },
  {
    id: "distressed-restructuring-businesses",
    number: "11",
    segment: "B2B",
    title: {
      en: "Businesses Facing Financial Difficulties",
      ar: "الشركات اللي بتواجه صعوبات مالية",
    },
    need: {
      en: "Organize outstanding obligations and financial information for debt-restructuring discussions.",
      ar: "نظّم بيانات الالتزامات القائمة والمستندات المالية لمناقشة إعادة هيكلة المديونيات مع البنك.",
    },
    specialtyId: "industrial-machinery-restructuring",
  },
  {
    id: "new-businesses-startups",
    number: "12",
    segment: "B2B",
    title: {
      en: "New Businesses & Startups",
      ar: "الشركات الجديدة والناشئة",
    },
    need: {
      en: "Understand bank eligibility, documentation and potential collateral requirements before applying.",
      ar: "اعرف شروط التقديم والمستندات والضمانات اللي ممكن يطلبها البنك قبل بدء الإجراءات.",
    },
    specialtyId: "corporate-sme-expansion",
  },
];

export default function FinancingSolutionsPage() {
  const { lang, openCaseModal, openCallbackModal } = useAtelier();
  const [filter, setFilter] = useState<FilterMode>("ALL");

  const filteredSpecialties =
    filter === "ALL" ? SPECIALTIES : SPECIALTIES.filter((s) => s.segment === filter);

  const filteredPersonas =
    filter === "ALL"
      ? SOLUTIONS_BORROWER_PROFILES
      : SOLUTIONS_BORROWER_PROFILES.filter((p) => p.segment === filter);

  const openChecklistById = (specialtyId: string) => {
    const found = SPECIALTIES.find((s) => s.id === specialtyId) ?? SPECIALTIES[0];
    openCaseModal(found);
  };

  return (
    <div className="bg-[#060605] text-[#F5F1E6]">
      {/* Obsidian Editorial Hero */}
      <section className="atelier-obsidian-sheen relative border-b border-[#D8B159]/20 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
                {lang === "ar"
                  ? "حلول التمويل للأفراد والشركات"
                  : "FINANCING SOLUTIONS · INDIVIDUALS & BUSINESSES"}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F5F1E6] sm:text-6xl">
                {lang === "ar" ? (
                  <>
                    <span>خيارات تمويل</span>{" "}
                    <span className="text-[#D8B159]">تناسب احتياجاتك</span>
                  </>
                ) : (
                  <>
                    <span>Financing Options</span>{" "}
                    <span className="font-serif italic font-semibold text-[#D8B159]">
                      for Your Next Step
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F5F1E6]/78 sm:text-base">
                {lang === "ar"
                  ? "اكتشف ٨ مسارات تمويلية و١٢ فئة من العملاء، واعرف الخيارات المناسبة لاحتياجك والأوراق اللي ممكن تحتاجها للتقديم للبنك."
                  : "Explore eight financing tracks and twelve borrower profiles. Find the options relevant to your needs and learn what documents may be required for bank review."}
              </p>
            </div>

            {/* Segment Filter Pills (Single-Row Snap Scroll on Mobile, 44px Touch Height) */}
            <div className="flex w-full snap-x snap-mandatory gap-1.5 overflow-x-auto rounded-full border border-[#D8B159]/30 bg-[#0D0C09] p-1.5 atelier-no-scrollbar whitespace-nowrap sm:inline-flex sm:w-auto sm:overflow-visible">
              {(["ALL", "B2C", "B2B"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  aria-pressed={filter === tab}
                  className={`min-h-[44px] shrink-0 snap-start cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors sm:px-5 ${
                    filter === tab
                      ? "bg-[#D8B159] text-[#060605]"
                      : "text-[#E6D3A3]/80 hover:text-[#F5F1E6]"
                  }`}
                >
                  {tab === "ALL"
                    ? lang === "ar"
                      ? "الكل (٨)"
                      : "All Tracks (8)"
                    : tab === "B2C"
                      ? lang === "ar"
                        ? "أفراد"
                        : "Individuals (B2C)"
                      : lang === "ar"
                        ? "شركات"
                        : "Businesses (B2B)"}
                </button>
              ))}
            </div>
          </div>

          {/* 8 Specialties Photo Gallery */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSpecialties.map((item) => {
              const segmentLabel =
                item.segment === "B2C"
                  ? lang === "ar"
                    ? "أفراد"
                    : "B2C"
                  : lang === "ar"
                    ? "شركات"
                    : "B2B";

              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-[26px] border border-[#D8B159]/22 bg-[#0D0C09] transition-all hover:border-[#D8B159]/55"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt[lang]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C09] via-[#0D0C09]/25 to-transparent" />
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="font-serif italic text-3xl font-semibold text-[#D8B159]">
                        {item.index}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          item.segment === "B2C"
                            ? "bg-[#D8B159] text-[#060605]"
                            : "border border-[#D8B159]/45 bg-[#16130C] text-[#D8B159]"
                        }`}
                      >
                        {segmentLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-bold tracking-[0.06em] text-[#D8B159] mm-tabular">
                        {item.index} | {segmentLabel}
                      </p>

                      <h2 className="mt-2.5 text-xl font-bold text-[#F5F1E6]">
                        {item.title[lang]}
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#F5F1E6]/80 sm:text-sm">
                        {item.summary[lang]}
                      </p>
                      <p className="mt-3 rounded-xl border border-[#F5F1E6]/10 bg-[#15130E] px-3.5 py-2.5 text-xs leading-relaxed text-[#E6D3A3]/88">
                        {item.cairoReality[lang]}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2.5 border-t border-[#F5F1E6]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => openCaseModal(item)}
                        className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D8B159]/40 bg-[#15130E] px-4 py-2.5 text-xs font-bold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                        <span>{lang === "ar" ? "الورق المطلوب" : "Checklist"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openCallbackModal(item.title[lang])}
                        className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#D8B159] px-4 py-2.5 text-xs font-bold text-[#060605] transition-colors hover:bg-[#E6D3A3]"
                      >
                        <span>{lang === "ar" ? "ابدأ ملفك" : "Start Application"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Warm Cairo Travertine Section: All 12 Borrower Profiles */}
      <section className="atelier-travertine-surface py-20 text-[#0B0A08] sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#544117]">
              {lang === "ar"
                ? "١٢ فئة من العملاء | أفراد وشركات"
                : "12 BORROWER PROFILES · INDIVIDUALS & BUSINESSES"}
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-[#0B0A08] sm:text-5xl">
              {lang === "ar"
                ? "اعرف خيارات التمويل المناسبة لحالتك"
                : "Find the Financing Profile That Fits You"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#403314] sm:text-base">
              {lang === "ar"
                ? "اختار الفئة الأقرب لحالتك واعرف المستندات اللي ممكن تحتاجها للتقديم."
                : "Choose the profile closest to your situation to explore the relevant documentation requirements."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPersonas.map((persona) => (
              <div
                key={persona.id}
                className="flex flex-col justify-between rounded-2xl border border-[#544117]/20 bg-[#F4EFE6] p-6 shadow-[0_12px_32px_rgba(6,6,5,0.06)] transition-all hover:border-[#0B0A08]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                        persona.segment === "B2C"
                          ? "bg-[#0B0A08] text-[#F5F1E6]"
                          : "border border-[#D8B159]/50 bg-[#16130C] text-[#D8B159]"
                      }`}
                    >
                      {persona.segment === "B2C" ? (
                        <User className="h-3 w-3 text-[#D8B159]" aria-hidden="true" />
                      ) : (
                        <Building2 className="h-3 w-3 text-[#D8B159]" aria-hidden="true" />
                      )}
                      <span>
                        {persona.segment === "B2C"
                          ? lang === "ar"
                            ? "أفراد"
                            : "B2C"
                          : lang === "ar"
                            ? "شركات"
                            : "B2B"}
                      </span>
                    </span>
                    <span className="font-serif italic text-xl font-semibold text-[#544117]">
                      {persona.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0B0A08]">
                    {persona.title[lang]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#403314] sm:text-sm">
                    {persona.need[lang]}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#544117]/15 pt-4">
                  <button
                    type="button"
                    onClick={() => openChecklistById(persona.specialtyId)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0B0A08] transition-colors hover:text-[#544117]"
                  >
                    <span>
                      {lang === "ar"
                        ? "عرض قائمة المستندات المناسبة"
                        : "Open Matched Checklist"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
