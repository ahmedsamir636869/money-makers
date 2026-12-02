"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Building2, Clock, FileText, User } from "lucide-react";
import { BUYER_PERSONAS, SPECIALTIES } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

type FilterMode = "ALL" | "B2C" | "B2B";

export default function FinancingSolutionsPage() {
  const { lang, openCaseModal, openCallbackModal } = useAtelier();
  const [filter, setFilter] = useState<FilterMode>("ALL");

  const filteredSpecialties =
    filter === "ALL" ? SPECIALTIES : SPECIALTIES.filter((s) => s.segment === filter);

  const filteredPersonas =
    filter === "ALL" ? BUYER_PERSONAS : BUYER_PERSONAS.filter((p) => p.segment === filter);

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
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D8B159]">
                {lang === "ar"
                  ? "حلول التمويل البنكي · ٨ مسارات و ١٢ شريحة"
                  : "FINANCING SOLUTIONS · 8 TRACKS & 12 PERSONAS"}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#F5F1E6] sm:text-6xl">
                {lang === "ar" ? (
                  <>
                    <span>مسارات التمويل</span>{" "}
                    <span className="font-serif text-[#D8B159]">للأفراد والشركات</span>
                  </>
                ) : (
                  <>
                    <span>B2C &amp; B2B</span>{" "}
                    <span className="font-serif italic font-semibold text-[#D8B159]">
                      Financing Architecture
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F5F1E6]/78 sm:text-base">
                {lang === "ar"
                  ? "استعرض جميع برامج التيسير المالي وتجهيز الملفات للبنوك المصرية، وافتح قائمة المستندات التفاعلية الخاصة بكل مسار."
                  : "Filter every individual and corporate Egyptian bank-loan dossier track, inspect realistic EGP brackets, and open interactive document checklists."}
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
                        ? "الأفراد B2C"
                        : "Individuals B2C"
                      : lang === "ar"
                        ? "الشركات B2B"
                        : "Companies B2B"}
                </button>
              ))}
            </div>
          </div>

          {/* 8 Specialties Photo Gallery */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSpecialties.map((item) => (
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
                      {item.segment}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="tabular-nums-clean font-bold text-[#D8B159]">
                        {item.egpRange[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#F5F1E6]/62">
                        <Clock className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                        <span>{item.timeline[lang]}</span>
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-[#F5F1E6]">{item.title[lang]}</h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F5F1E6]/78 sm:text-sm">
                      {item.summary[lang]}
                    </p>
                    <p className="mt-3 rounded-xl border border-[#F5F1E6]/10 bg-[#15130E] px-3.5 py-2.5 text-xs leading-relaxed text-[#E6D3A3]/85">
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
                      <span>{lang === "ar" ? "قائمة المستندات" : "Checklist"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openCallbackModal(item.title[lang])}
                      className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#D8B159] px-4 py-2.5 text-xs font-bold text-[#060605] transition-colors hover:bg-[#E6D3A3]"
                    >
                      <span>{lang === "ar" ? "ابدأ الملف" : "Start File"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Cairo Travertine Section: All 12 Egyptian Borrower Personas */}
      <section className="atelier-travertine-surface py-20 text-[#0B0A08] sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#544117]">
              {lang === "ar"
                ? "١٢ شريحة مصرية معتمدة · أفراد وشركات"
                : "12 EGYPTIAN BORROWER PERSONAS · B2C & B2B"}
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] text-[#0B0A08] sm:text-5xl">
              {lang === "ar"
                ? "اختر وضعك الحالي للوصول إلى ملفك"
                : "Find Your Exact Cairo Profile"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#403314] sm:text-base">
              {lang === "ar"
                ? "لكل شريحة طريقة مختلفة في إثبات الدخل والتدفقات النقدية أمام البنوك المصرية. اضغط على أي شريحة لاستعراض مستنداتها."
                : "Every borrower type faces distinct Egyptian bank underwriting checks. Select your profile below to inspect its exact document checklist."}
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
                      <span>{persona.segment}</span>
                    </span>
                    <span className="font-serif italic text-xl font-semibold text-[#544117]">
                      {persona.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0B0A08]">{persona.title[lang]}</h3>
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
                      {lang === "ar" ? "عرض قائمة المستندات المناسبة" : "Open Matched Checklist"}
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
