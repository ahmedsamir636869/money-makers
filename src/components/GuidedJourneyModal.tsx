"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Lock,
  Phone,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { SPECIALTIES, type FinancingSpecialty, type Segment } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

const SHEET_SPRING = { type: "spring" as const, stiffness: 360, damping: 30 };
const STEP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const JOURNEY_NEXT_STEPS = [
  {
    num: "01",
    en: "Cairo Advisor Review & Call",
    ar: "مراجعة مستشار القاهرة ومكالمة التأهيل",
    subEn:
      "A senior Cairo specialist reviews your selected track and calls to confirm eligibility and next steps.",
    subAr:
      "يراجع مستشارنا في القاهرة مسارك التمويلي ويتواصل معك هاتفياً لتأكيد الأهلية والخطوات التالية.",
  },
  {
    num: "02",
    en: "Written Scope & Multi-Bank Shortlist",
    ar: "نطاق أتعاب مكتوب وترشيح البنوك الأنسب",
    subEn:
      "Transparent success-based terms disclosed in writing upfront alongside matched Egyptian banks.",
    subAr:
      "توضيح الأتعاب القائمة على الإنجاز كتابياً قبل البدء مع ترشيح البرامج البنكية الأنسب لك.",
  },
  {
    num: "03",
    en: "Document Pack Audit & Submission",
    ar: "تدقيق ملف المستندات والتقديم البنكي",
    subEn:
      "Discrepancy-free file assembly and active follow-up until the lending bank issues its decision.",
    subAr:
      "تجهيز ملف موحد خالٍ من التعارضات ومتابعة مستمرة حتى صدور قرار البنك المستقل.",
  },
] as const;

export function GuidedJourneyModal() {
  const {
    lang,
    journeyOpen,
    journeySegment,
    closeJourneyModal,
    openCaseModal,
  } = useAtelier();
  const isAr = lang === "ar";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stepDir, setStepDir] = useState<1 | -1>(1);
  const [segment, setSegment] = useState<Segment>("B2C");
  const [selectedTrackId, setSelectedTrackId] = useState<string>("auto-financing");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [consent, setConsent] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const goToStep = (next: 1 | 2 | 3) => {
    setStepDir(next >= step ? 1 : -1);
    setStep(next);
  };

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0 });
  }, [step, submittedRef, journeyOpen]);

  // Initialize state cleanly whenever opened
  useEffect(() => {
    if (!journeyOpen) return;
    const initialSeg: Segment = journeySegment ?? "B2C";
    setSegment(initialSeg);
    const defaultTrack =
      SPECIALTIES.find((s) => s.segment === initialSeg) ?? SPECIALTIES[0];
    setSelectedTrackId(defaultTrack.id);
    setFullName("");
    setPhone("");
    setCompanyName("");
    setConsent(false);
    setSubmittedRef(null);
    setStepDir(1);
    setStep(journeySegment ? 2 : 1);
  }, [journeyOpen, journeySegment]);

  // Escape key dismissal
  useEffect(() => {
    if (!journeyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeJourneyModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [journeyOpen, closeJourneyModal]);

  const segmentTracks = useMemo(
    () => SPECIALTIES.filter((s) => s.segment === segment),
    [segment]
  );

  const selectedTrack: FinancingSpecialty = useMemo(() => {
    return (
      SPECIALTIES.find((s) => s.id === selectedTrackId) ??
      segmentTracks[0] ??
      SPECIALTIES[0]
    );
  }, [selectedTrackId, segmentTracks]);

  const handleSelectSegment = (nextSeg: Segment, autoAdvance: boolean) => {
    setSegment(nextSeg);
    const firstForSeg =
      SPECIALTIES.find((s) => s.segment === nextSeg) ?? SPECIALTIES[0];
    if (selectedTrack.segment !== nextSeg) {
      setSelectedTrackId(firstForSeg.id);
    }
    if (nextSeg !== "B2B") {
      setCompanyName("");
    }
    if (autoAdvance) {
      goToStep(2);
    }
  };

  const handleSelectTrack = (track: FinancingSpecialty, autoAdvance: boolean) => {
    setSelectedTrackId(track.id);
    if (autoAdvance) {
      goToStep(3);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !consent) return;
    const code = `MM-CAI-${Math.floor(100000 + Math.random() * 900000)}`;
    setStepDir(1);
    setSubmittedRef(code);
  };

  const handleViewChecklist = () => {
    closeJourneyModal();
    openCaseModal(selectedTrack);
  };

  const progressPct = (step / 3) * 100;
  const stepOffsetX = (isAr ? -18 : 18) * stepDir;
  const trimmedName = fullName.trim();
  const trimmedCompany = companyName.trim();

  return (
    <AnimatePresence>
      {journeyOpen && (
        <motion.div
          key="guided-journey-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[82] flex items-end justify-center bg-[#060605]/86 p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guided-journey-title"
          data-lenis-prevent=""
          data-lenis-prevent-wheel=""
          data-lenis-prevent-touch=""
          onClick={closeJourneyModal}
        >
          <motion.div
            key="guided-journey-sheet"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={SHEET_SPRING}
            className="relative flex max-h-[90dvh] sm:max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[32px] rounded-b-none border border-[#D8B159]/40 bg-[#0D0C09] shadow-[0_32px_100px_rgba(0,0,0,0.92)] sm:rounded-[28px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle Champagne Specular Top Rim */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/75 to-transparent"
            />

            {/* Mobile Drag Handle Pill */}
            <div
              className="mx-auto mt-3 mb-1 h-1 w-11 shrink-0 rounded-full bg-[#E6D3A3]/30 sm:hidden"
              aria-hidden="true"
            />

            {/* Top Sticky Wizard Header + Progress Bar */}
            <div className="shrink-0 border-b border-[#F5F1E6]/10 px-5 pt-3 pb-4 sm:px-7 sm:pt-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D8B159]">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {submittedRef
                          ? isAr
                            ? "مكتب القاهرة للاستشارات"
                            : "CAIRO ADVISORY DESK"
                          : isAr
                            ? "رحلة ٣٠ ثانية التفاعلية"
                            : "30-SECOND GUIDED JOURNEY"}
                      </span>
                    </span>
                    <span className="tabular-nums-clean rounded-full border border-[#D8B159]/35 bg-[#16130C] px-2.5 py-0.5 text-[11px] font-bold text-[#E6D3A3]">
                      {submittedRef
                        ? isAr
                          ? "تم تسجيل الطلب"
                          : "Confirmed"
                        : isAr
                          ? `الخطوة ${step} من ٣`
                          : `Step ${step} of 3`}
                    </span>
                  </div>

                  <h2
                    id="guided-journey-title"
                    className="mt-2 text-xl font-bold text-[#F5F1E6] sm:text-2xl"
                  >
                    {submittedRef
                      ? isAr
                        ? "تم استلام طلب مكالمة المستشار"
                        : "Cairo Advisory Call Requested"
                      : step === 1
                        ? isAr
                          ? "اختر قطاع التمويل المناسب لك"
                          : "Choose Your Client Profile"
                        : step === 2
                          ? isAr
                            ? "ما هو هدفك التمويلي بالتحديد؟"
                            : "Pick Your Exact Financing Goal"
                          : isAr
                            ? "بيانات التواصل"
                            : "Your Contact Details"}
                  </h2>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={closeJourneyModal}
                  aria-label={isAr ? "إغلاق الدليل التفاعلي" : "Close guided journey"}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F5F1E6]/18 bg-[#15130E] text-[#F5F1E6] transition-colors hover:border-[#D8B159] hover:text-[#D8B159]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Live Champagne-Gold Step Progress Track */}
              {!submittedRef && (
                <div className="mt-3.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F5F1E6]/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#A87C22] via-[#E6D3A3] to-[#D8B159]"
                      initial={false}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.36, ease: STEP_EASE }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] font-semibold">
                    {[
                      { num: 1 as const, en: "1. Profile", ar: "١. القطاع" },
                      { num: 2 as const, en: "2. Goal", ar: "٢. الهدف" },
                      { num: 3 as const, en: "3. Contact", ar: "٣. التواصل" },
                    ].map((item) => {
                      const isActive = step === item.num;
                      const isDone = step > item.num;
                      return (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => {
                            if (item.num <= step) goToStep(item.num);
                          }}
                          disabled={item.num > step}
                          className={`transition-colors ${
                            isActive
                              ? "text-[#D8B159]"
                              : isDone
                                ? "cursor-pointer text-[#E6D3A3]/90 hover:text-[#D8B159]"
                                : "text-[#F5F1E6]/35"
                          }`}
                        >
                          {isAr ? item.ar : item.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Scrollable Step Body With Silky Directional Slide */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent=""
              data-lenis-prevent-wheel=""
              data-lenis-prevent-touch=""
              className="flex-1 min-h-0 overflow-x-hidden atelier-modal-scroll px-5 py-5 sm:px-7 sm:py-6"
            >
              <AnimatePresence mode="wait" initial={false}>
                {/* CONFIRMATION VIEW */}
                {submittedRef ? (
                  <motion.div
                    key="journey-confirmed"
                    initial={{ opacity: 0, x: stepOffsetX }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -stepOffsetX }}
                    transition={{ duration: 0.26, ease: STEP_EASE }}
                    className="space-y-5"
                  >
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D8B159]/50 bg-[#16130C] text-[#D8B159] shadow-[0_0_24px_rgba(216,177,89,0.22)]"
                      >
                        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                      </motion.div>

                      <p className="mt-3 text-sm font-bold text-[#F5F1E6] sm:text-base">
                        {isAr
                          ? `شكراً لك يا ${trimmedName}`
                          : `Thank you, ${trimmedName}`}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F1E6]/76 sm:text-sm">
                        {isAr
                          ? "تم توجيه طلبك إلى مكتب القاهرة. سيتواصل معك أحد مستشارينا هاتفياً لمراجعة أهليتك وشرح نطاق الأتعاب بوضوح."
                          : "Your request has been routed to our Cairo desk. An advisor will call you shortly to discuss eligibility and written facilitation terms."}
                      </p>

                      {/* Dossier Reference & Track Summary Card */}
                      <div className="mx-auto mt-4 max-w-md rounded-2xl border border-[#D8B159]/40 bg-[#15130E] px-4 py-3.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6D3A3]">
                          {isAr ? "الرقم المرجعي للطلب" : "Dossier Reference"}
                        </p>
                        <p
                          dir="ltr"
                          className="tabular-nums-clean mt-1 text-xl font-extrabold text-[#D8B159] sm:text-2xl"
                        >
                          {submittedRef}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-[#F5F1E6]/78">
                          <span className="rounded-full bg-[#D8B159] px-2 py-0.5 text-[10px] font-extrabold text-[#060605]">
                            {selectedTrack.segment}
                          </span>
                          <span className="font-semibold text-[#F5F1E6]">
                            {selectedTrack.title[lang]}
                          </span>
                          {segment === "B2B" && trimmedCompany && (
                            <span className="text-[#E6D3A3]/85">
                              · {trimmedCompany}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Crisp 3-Step "What Happens Next" Timeline */}
                    <div className="rounded-2xl border border-[#F5F1E6]/12 bg-[#14120E] p-4 sm:p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D8B159]">
                        {isAr ? "ماذا يحدث بعد ذلك؟" : "WHAT HAPPENS NEXT"}
                      </p>
                      <ol className="mt-3.5 space-y-3">
                        {JOURNEY_NEXT_STEPS.map((item, idx) => (
                          <motion.li
                            key={item.num}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: 0.08 + idx * 0.06,
                              ease: STEP_EASE,
                            }}
                            className="flex items-start gap-3 rounded-xl border border-[#F5F1E6]/8 bg-[#0D0C09] p-3"
                          >
                            <span className="tabular-nums-clean inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D8B159]/45 bg-[#16130C] text-[11px] font-extrabold text-[#D8B159]">
                              {item.num}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#F5F1E6] sm:text-sm">
                                {isAr ? item.ar : item.en}
                              </p>
                              <p className="mt-0.5 text-[11px] leading-relaxed text-[#F5F1E6]/68">
                                {isAr ? item.subAr : item.subEn}
                              </p>
                            </div>
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  /* STEP 1: PROFILE SELECTION */
                  <motion.div
                    key="journey-step-1"
                    initial={{ opacity: 0, x: stepOffsetX }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -stepOffsetX }}
                    transition={{ duration: 0.24, ease: STEP_EASE }}
                    className="space-y-4"
                  >
                    <p className="text-xs leading-relaxed text-[#F5F1E6]/75 sm:text-sm">
                      {isAr
                        ? "اضغط على القطاع الأقرب لاحتياجك لاختيار مسارك التمويلي والتواصل مع مستشار القاهرة فوراً — بدون تسجيل دخول."
                        : "Tap the profile that matches your need to pick your Cairo financing track and connect with an advisor — no login required."}
                    </p>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {/* B2C Card */}
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectSegment("B2C", true)}
                        aria-pressed={segment === "B2C"}
                        className={`group flex min-h-[156px] cursor-pointer flex-col justify-between rounded-[24px] border p-5 text-start transition-all ${
                          segment === "B2C"
                            ? "border-[#D8B159] bg-gradient-to-br from-[#1E180D] to-[#12100C] shadow-[0_14px_38px_rgba(216,177,89,0.16)]"
                            : "border-[#F5F1E6]/14 bg-[#14120E] hover:border-[#D8B159]/55"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D8B159]/40 bg-[#0D0C09] text-[#D8B159]">
                            <User className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="tabular-nums-clean rounded-full border border-[#D8B159]/35 bg-[#060605]/80 px-2.5 py-1 text-[11px] font-bold text-[#E6D3A3]">
                            {isAr ? "١٠٠ ألف – ١٥ مليون ج.م" : "EGP 100K – 15M"}
                          </span>
                        </div>

                        <div className="mt-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D8B159]">
                            {isAr ? "قطاع الأفراد · B2C" : "B2C INDIVIDUAL"}
                          </p>
                          <h3 className="mt-1 text-lg font-bold text-[#F5F1E6]">
                            {isAr ? "تمويل شخصي وسيارة وعقار" : "Personal, Car & Home"}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E6]/72">
                            {isAr
                              ? "للموظفين، أصحاب المهن الحرة، شراء سيارة، تمويل عقاري وتشطيب، أو سداد مديونية قائمة."
                              : "Salaried employees, professionals, new/used cars, mortgages, finishing, or loan buyouts."}
                          </p>
                        </div>
                      </motion.button>

                      {/* B2B Card */}
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectSegment("B2B", true)}
                        aria-pressed={segment === "B2B"}
                        className={`group flex min-h-[156px] cursor-pointer flex-col justify-between rounded-[24px] border p-5 text-start transition-all ${
                          segment === "B2B"
                            ? "border-[#D8B159] bg-gradient-to-br from-[#1E180D] to-[#12100C] shadow-[0_14px_38px_rgba(216,177,89,0.16)]"
                            : "border-[#F5F1E6]/14 bg-[#14120E] hover:border-[#D8B159]/55"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D8B159]/40 bg-[#0D0C09] text-[#D8B159]">
                            <Building2 className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="tabular-nums-clean rounded-full border border-[#D8B159]/35 bg-[#060605]/80 px-2.5 py-1 text-[11px] font-bold text-[#E6D3A3]">
                            {isAr ? "١ مليون – ٥٠ مليون+ ج.م" : "EGP 1M – 50M+"}
                          </span>
                        </div>

                        <div className="mt-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D8B159]">
                            {isAr ? "قطاع الشركات · B2B" : "B2B COMPANY"}
                          </p>
                          <h3 className="mt-1 text-lg font-bold text-[#F5F1E6]">
                            {isAr ? "توسع الشركات ورأس المال والآلات" : "Working Capital & Expansion"}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E6]/72">
                            {isAr
                              ? "توسع الفروع، رأس المال العامل، خطوط الإنتاج والأساطيل، الأجهزة الطبية، أو إعادة الهيكلة."
                              : "SME growth, working capital lines, factory machinery, fleets, medical capex, or restructuring."}
                          </p>
                        </div>
                      </motion.button>
                    </div>
                  </motion.div>
                ) : step === 2 ? (
                  /* STEP 2: EXACT FINANCING GOAL */
                  <motion.div
                    key="journey-step-2"
                    initial={{ opacity: 0, x: stepOffsetX }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -stepOffsetX }}
                    transition={{ duration: 0.24, ease: STEP_EASE }}
                    className="space-y-4"
                  >
                    {/* Quick inline segment switch chip With Spring Capsule */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#F5F1E6]/75">
                        {isAr
                          ? "اختر هدفك التمويلي بدقة ثم أدخل اسمك ورقم هاتفك لتواصل مستشار القاهرة:"
                          : "Select your exact goal, then share your name and phone for a Cairo advisor call:"}
                      </p>
                      <LayoutGroup id={`journey-seg-${lang}`}>
                        <div className="relative inline-flex rounded-full border border-[#F5F1E6]/14 bg-[#15130E] p-0.5">
                          {(["B2C", "B2B"] as const).map((seg) => (
                            <button
                              key={seg}
                              type="button"
                              onClick={() => handleSelectSegment(seg, false)}
                              className={`relative min-h-[34px] cursor-pointer rounded-full px-3 text-[11px] font-bold transition-colors ${
                                segment === seg
                                  ? "text-[#060605]"
                                  : "text-[#E6D3A3]/75 hover:text-[#F5F1E6]"
                              }`}
                            >
                              {segment === seg && (
                                <motion.span
                                  layoutId="journey-seg-pill"
                                  aria-hidden="true"
                                  transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
                                  className="pointer-events-none absolute inset-0 rounded-full bg-[#D8B159]"
                                />
                              )}
                              <span className="relative z-10">
                                {seg === "B2C"
                                  ? isAr
                                    ? "أفراد B2C"
                                    : "B2C"
                                  : isAr
                                    ? "شركات B2B"
                                    : "B2B"}
                              </span>
                            </button>
                          ))}
                        </div>
                      </LayoutGroup>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {segmentTracks.map((track) => {
                        const isSelected = track.id === selectedTrack.id;
                        return (
                          <motion.button
                            key={track.id}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSelectTrack(track, true)}
                            aria-pressed={isSelected}
                            className={`group flex min-h-[78px] cursor-pointer items-center gap-3.5 rounded-2xl border p-3 text-start transition-all ${
                              isSelected
                                ? "border-[#D8B159] bg-[#1B160D] shadow-[0_10px_28px_rgba(216,177,89,0.14)]"
                                : "border-[#F5F1E6]/12 bg-[#14120E] hover:border-[#D8B159]/50"
                            }`}
                          >
                            <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D8B159]/25">
                              <Image
                                src={track.image}
                                alt={track.imageAlt[lang]}
                                fill
                                sizes="64px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-bold leading-snug text-[#F5F1E6]">
                                {track.title[lang]}
                              </p>
                              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                                <span className="tabular-nums-clean font-bold text-[#D8B159]">
                                  {track.egpRange[lang]}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[#F5F1E6]/62">
                                  <Clock className="h-3 w-3 text-[#E6D3A3]" aria-hidden="true" />
                                  <span>{track.timeline[lang]}</span>
                                </span>
                              </div>
                            </div>

                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#D8B159] transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                              aria-hidden="true"
                            />
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  /* STEP 3: CLEAN NAME & PHONE NUMBER FORM */
                  <motion.form
                    key="journey-step-3"
                    id="guided-journey-contact-form"
                    onSubmit={handleContactSubmit}
                    initial={{ opacity: 0, x: stepOffsetX }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -stepOffsetX }}
                    transition={{ duration: 0.24, ease: STEP_EASE }}
                    className="space-y-4"
                  >
                    {/* Compact Selected Track Recap Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D8B159]/35 bg-[#15130E] px-3.5 py-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="shrink-0 rounded-full bg-[#D8B159] px-2.5 py-0.5 text-[10px] font-extrabold text-[#060605]">
                          {selectedTrack.segment}
                        </span>
                        <span className="truncate text-xs font-bold text-[#F5F1E6] sm:text-sm">
                          {selectedTrack.title[lang]}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="shrink-0 cursor-pointer text-xs font-bold text-[#D8B159] underline-offset-4 hover:underline"
                      >
                        {isAr ? "تغيير المسار" : "Change"}
                      </button>
                    </div>

                    {/* Clean Obsidian-Gold Contact Inputs */}
                    <div className="space-y-3.5 rounded-2xl border border-[#F5F1E6]/10 bg-[#13110D] p-4 sm:p-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="journey-full-name"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#E6D3A3]"
                        >
                          <User className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                          <span>{isAr ? "الاسم الكامل *" : "Full Name *"}</span>
                        </label>
                        <input
                          id="journey-full-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={isAr ? "مثال: كريم منصور" : "e.g. Karim Mansour"}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#0D0C09] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 transition-colors focus:border-[#D8B159] focus:outline-none"
                        />
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="journey-phone"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#E6D3A3]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                          <span>{isAr ? "رقم الهاتف *" : "Phone Number *"}</span>
                        </label>
                        <input
                          id="journey-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+20 10 1234 5678"
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#0D0C09] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 transition-colors focus:border-[#D8B159] focus:outline-none"
                        />
                      </div>

                      {/* Optional Company Name — B2B Only */}
                      {segment === "B2B" && (
                        <div>
                          <label
                            htmlFor="journey-company-name"
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#E6D3A3]"
                          >
                            <Building2 className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                            <span>
                              {isAr ? "اسم الشركة (اختياري)" : "Company Name (Optional)"}
                            </span>
                          </label>
                          <input
                            id="journey-company-name"
                            type="text"
                            autoComplete="organization"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            placeholder={
                              isAr ? "مثال: شركة النيل للصناعات" : "e.g. Nile Industrial Co."
                            }
                            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#0D0C09] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 transition-colors focus:border-[#D8B159] focus:outline-none"
                          />
                        </div>
                      )}
                    </div>

                    {/* Privacy Note */}
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#D8B159]/22 bg-[#15130E]/75 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#E6D3A3]/85">
                      <ShieldCheck
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8B159]"
                        aria-hidden="true"
                      />
                      <span>
                        {isAr
                          ? "لا نطلب رقم قومي أو أرقام حسابات بنكية عبر الإنترنت — بياناتك تُستخدم فقط للتواصل من مكتب القاهرة."
                          : "Zero National ID or bank account numbers requested online — your details are used solely so our Cairo desk can call you."}
                      </span>
                    </div>

                    {/* 1-Tap Compliance Consent Checkbox */}
                    <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-[#F5F1E6]/12 bg-[#15130E]/85 p-3.5 text-xs leading-relaxed text-[#F5F1E6]/82 transition-colors hover:border-[#D8B159]/40">
                      <input
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mm-check mt-0.5"
                      />
                      <span>
                        {isAr
                          ? "أُقر بأن ماني ميكرز مصر شريك استشارات وتيسير تمويل مستقل وليست بنكاً، وأن قرار الموافقة الائتمانية النهائي يخص البنك المموّل وحده."
                          : "I understand Money Makers Egypt is an independent facilitation advisory (not a bank) and final credit approval rests solely with the lending bank."}
                      </span>
                    </label>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Thumb-Zone Footer CTA */}
            <div className="shrink-0 border-t border-[#F5F1E6]/10 bg-[#0D0C09]/96 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-7">
              {submittedRef ? (
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={handleViewChecklist}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D8B159]/45 bg-[#15130E] px-5 text-xs font-bold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6] sm:w-auto sm:text-sm"
                  >
                    <FileText className="h-4 w-4 text-[#D8B159]" aria-hidden="true" />
                    <span>{isAr ? "عرض قائمة المستندات" : "View Document Checklist"}</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={closeJourneyModal}
                    className="atelier-gold-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-7 text-xs font-bold text-[#060605] shadow-[0_8px_24px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_10px_28px_rgba(216,177,89,0.44)] sm:w-auto sm:text-sm"
                  >
                    <span className="relative z-10">
                      {isAr ? "العودة للموقع" : "Return to Site"}
                    </span>
                  </motion.button>
                </div>
              ) : step === 1 ? (
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#E6D3A3]/75">
                    <Lock className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                    <span>{isAr ? "بدون بيانات حساسة أونلاين" : "No sensitive IDs online"}</span>
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goToStep(2)}
                    className="atelier-gold-shimmer inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-6 text-xs font-bold text-[#060605] transition-shadow hover:shadow-[0_10px_28px_rgba(216,177,89,0.4)] sm:text-sm"
                  >
                    <span className="relative z-10">
                      {isAr ? "التالي: اختر الهدف" : "Next: Pick Goal"}
                    </span>
                    <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </motion.button>
                </div>
              ) : step === 2 ? (
                <div className="flex items-center justify-between gap-3">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => goToStep(1)}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F5F1E6]/18 bg-[#15130E] px-4 text-xs font-bold text-[#E6D3A3] transition-colors hover:border-[#D8B159]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    <span>{isAr ? "رجوع" : "Back"}</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goToStep(3)}
                    className="atelier-gold-shimmer inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-5 text-xs font-bold text-[#060605] transition-shadow hover:shadow-[0_10px_28px_rgba(216,177,89,0.4)] sm:flex-initial sm:text-sm"
                  >
                    <span className="relative z-10">
                      {isAr ? "التالي: بيانات التواصل" : "Next: Contact Details"}
                    </span>
                    <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </motion.button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => goToStep(2)}
                    className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F5F1E6]/18 bg-[#15130E] px-4 text-xs font-bold text-[#E6D3A3] transition-colors hover:border-[#D8B159]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    <span>{isAr ? "رجوع" : "Back"}</span>
                  </motion.button>

                  <motion.button
                    type="submit"
                    form="guided-journey-contact-form"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="atelier-gold-shimmer inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-5 text-xs font-bold text-[#060605] shadow-[0_8px_24px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_10px_30px_rgba(216,177,89,0.44)] sm:flex-initial sm:px-6 sm:text-sm"
                  >
                    <span className="relative z-10">
                      {isAr ? "اطلب مكالمة المستشار" : "Request Advisory Call"}
                    </span>
                    <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
