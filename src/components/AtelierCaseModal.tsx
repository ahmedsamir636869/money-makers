"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Circle, Clock, ShieldCheck, X } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";

const SHEET_SPRING = { type: "spring" as const, stiffness: 360, damping: 30 };

export function AtelierCaseModal() {
  const { lang, activeCase, closeCaseModal, openCallbackModal } = useAtelier();
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCheckedDocs({});
    scrollBodyRef.current?.scrollTo({ top: 0 });
  }, [activeCase?.id]);

  useEffect(() => {
    if (!activeCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCaseModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCase, closeCaseModal]);

  const totalDocs = activeCase ? activeCase.documents.length : 0;
  const readyCount = Object.values(checkedDocs).filter(Boolean).length;

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <AnimatePresence>
      {activeCase && (
        <motion.div
          key="atelier-case-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#060605]/84 p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="atelier-case-title"
          data-lenis-prevent=""
          data-lenis-prevent-wheel=""
          data-lenis-prevent-touch=""
          onClick={closeCaseModal}
        >
          <motion.div
            key={`atelier-case-sheet-${activeCase.id}`}
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={SHEET_SPRING}
            className="relative flex max-h-[90dvh] sm:max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[30px] rounded-b-none border border-[#D8B159]/38 bg-[#0D0C09] shadow-[0_32px_90px_rgba(0,0,0,0.88)] sm:rounded-[28px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle Champagne Specular Top Rim */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/70 to-transparent"
            />

            {/* Mobile Drag Handle Pill */}
            <div
              className="mx-auto mt-3 mb-1 h-1 w-11 shrink-0 rounded-full bg-[#E6D3A3]/30 sm:hidden"
              aria-hidden="true"
            />

            {/* Scrollable Sheet Body */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent=""
              data-lenis-prevent-wheel=""
              data-lenis-prevent-touch=""
              className="flex-1 min-h-0 atelier-modal-scroll"
            >
              {/* Top Hero Banner */}
              <div className="relative h-52 w-full overflow-hidden sm:h-64">
                <Image
                  src={activeCase.image}
                  alt={activeCase.imageAlt[lang]}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C09] via-[#0D0C09]/45 to-transparent" />

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={closeCaseModal}
                  aria-label={lang === "ar" ? "إغلاق النافذة" : "Close modal"}
                  className="absolute end-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F5F1E6]/25 bg-[#060605]/75 text-[#F5F1E6] backdrop-blur-md transition-colors hover:border-[#D8B159] hover:text-[#D8B159]"
                >
                  <X className="h-4 w-4" />
                </motion.button>

                <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-3 sm:inset-x-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#D8B159] px-3 py-1 text-[11px] font-bold text-[#060605]">
                        {activeCase.segment === "B2C"
                          ? lang === "ar"
                            ? "قطاع الأفراد · B2C"
                            : "B2C · INDIVIDUALS"
                          : lang === "ar"
                            ? "قطاع الشركات · B2B"
                            : "B2B · COMPANIES"}
                      </span>
                      <span className="tabular-nums-clean rounded-full border border-[#E6D3A3]/30 bg-[#060605]/75 px-3 py-1 text-[11px] font-semibold text-[#E6D3A3]">
                        {activeCase.egpRange[lang]}
                      </span>
                    </div>
                    <h2
                      id="atelier-case-title"
                      className="mt-2.5 text-xl font-bold text-[#F5F1E6] sm:text-3xl"
                    >
                      {activeCase.title[lang]}
                    </h2>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F1E6]/18 bg-[#060605]/75 px-3 py-1.5 text-xs text-[#E6D3A3]">
                    <Clock className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                    <span>{activeCase.timeline[lang]}</span>
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="space-y-5 p-5 sm:space-y-6 sm:p-7">
                <p className="text-sm leading-relaxed text-[#F5F1E6]/85 sm:text-base">
                  {activeCase.summary[lang]}
                </p>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#D8B159]/25 bg-[#15130E] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D8B159]">
                      {lang === "ar" ? "واقع السوق المصري" : "Cairo Underwriting Reality"}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F1E6]/82">
                      {activeCase.cairoReality[lang]}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#D8B159]/28 bg-[#16130C]/90 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6D3A3]">
                      {lang === "ar" ? "معيار الفحص المسبق" : "Pre-Submission Focus"}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F1E6]/85">
                      {activeCase.eligibilityHighlight[lang]}
                    </p>
                  </div>
                </div>

                {/* Interactive Document Checklist */}
                <div className="rounded-2xl border border-[#F5F1E6]/12 bg-[#15130E]/90 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#F5F1E6]">
                        {lang === "ar"
                          ? "قائمة المستندات الأساسية التفاعلية"
                          : "Interactive Core Document Checklist"}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#F5F1E6]/62">
                        {lang === "ar"
                          ? "حدّد المستندات المتوفرة لديك لمعرفة جاهزية ملفك — لا حاجة لرفع أي ملفات أونلاين."
                          : "Tick what you already have on hand to gauge readiness — zero sensitive files uploaded online."}
                      </p>
                    </div>
                    <span className="tabular-nums-clean rounded-full border border-[#D8B159]/40 bg-[#0D0C09] px-3 py-1 text-xs font-bold text-[#D8B159]">
                      {readyCount} / {totalDocs} {lang === "ar" ? "جاهز" : "Ready"}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    {activeCase.documents.map((doc, idx) => {
                      const isChecked = Boolean(checkedDocs[idx]);
                      return (
                        <motion.button
                          key={idx}
                          type="button"
                          whileTap={{ scale: 0.985 }}
                          onClick={() => toggleDoc(idx)}
                          aria-pressed={isChecked}
                          className={`flex min-h-[48px] w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-start text-xs transition-all sm:text-sm ${
                            isChecked
                              ? "border-[#D8B159]/60 bg-[#16130C] text-[#F5F1E6]"
                              : "border-[#F5F1E6]/10 bg-[#0D0C09] text-[#F5F1E6]/82 hover:border-[#D8B159]/30"
                          }`}
                        >
                          {isChecked ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-[#F5F1E6]/35" aria-hidden="true" />
                          )}
                          <span className={isChecked ? "line-through decoration-[#D8B159]/60" : ""}>
                            {doc[lang]}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Thumb-Zone Action Bar */}
            <div className="shrink-0 border-t border-[#F5F1E6]/10 bg-[#0D0C09]/96 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-7">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="inline-flex items-start gap-2 text-[11px] leading-relaxed text-[#F5F1E6]/65 sm:max-w-sm">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                  <span>
                    {lang === "ar"
                      ? "ماني ميكرز شريك تيسير مستقل؛ القرار الائتماني النهائي يخص البنك المموّل وحده."
                      : "Independent facilitation advisory; final credit approval rests solely with the lending bank."}
                  </span>
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    openCallbackModal({
                      segment: activeCase.segment,
                      trackId: activeCase.id,
                      fromJourney: false,
                    })
                  }
                  className="atelier-gold-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-6 py-3 text-xs font-bold text-[#060605] shadow-[0_8px_24px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_10px_30px_rgba(216,177,89,0.44)] sm:w-auto sm:text-sm"
                >
                  <span className="relative z-10">
                    {lang === "ar" ? "تجهيز هذا الملف مع القاهرة" : "Prepare This Dossier"}
                  </span>
                  <ArrowUpRight
                    className={`relative z-10 h-4 w-4 ${lang === "ar" ? "-scale-x-100" : ""}`}
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
