"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Lock,
  Send,
  User,
  X,
} from "lucide-react";
import { SPECIALTIES, type Segment } from "@/data/atelierData";
import { resolveSpecialty, useAtelier } from "@/context/AtelierContext";

const SHEET_SPRING = { type: "spring" as const, stiffness: 360, damping: 30 };
const STEP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const EGP_BRACKETS = [
  { id: "< 500K", en: "< 500K", ar: "أقل من ٥٠٠ ألف" },
  { id: "500K – 2M", en: "500K – 2M", ar: "٥٠٠ ألف – ٢ مليون" },
  { id: "2M – 10M", en: "2M – 10M", ar: "٢ – ١٠ ملايين" },
  { id: "10M+", en: "10M+", ar: "١٠ ملايين+" },
] as const;

const CONTACT_WINDOWS = [
  { id: "morning", en: "Morning 10–1", ar: "صباحاً ١٠–١" },
  { id: "afternoon", en: "Afternoon 1–5", ar: "ظهراً ١–٥" },
  { id: "evening", en: "Evening 5–8", ar: "مساءً ٥–٨" },
] as const;

const NEXT_STEPS = [
  {
    num: "01",
    en: "Cairo Advisor Review & Call",
    ar: "مراجعة مستشار القاهرة ومكالمة التأهيل",
    subEn: "We verify your segment, realistic EGP ceiling & CBE eligibility fit.",
    subAr: "مراجعة قطاعك والحد التمويلي الواقعي وضوابط الأهلية البنكية.",
  },
  {
    num: "02",
    en: "Written Scope & Multi-Bank Shortlist",
    ar: "نطاق أتعاب مكتوب وترشيح البنوك الأنسب",
    subEn: "Success-based terms disclosed upfront in writing before starting.",
    subAr: "توضيح الأتعاب القائمة على الإنجاز كتابياً قبل البدء بدون مفاجآت.",
  },
  {
    num: "03",
    en: "Document Pack Audit & Submission",
    ar: "تدقيق ملف المستندات والتقديم البنكي",
    subEn: "Discrepancy-free file assembly & active follow-up until bank decision.",
    subAr: "تجهيز ملف موحد خالٍ من التعارضات ومتابعة حتى قرار البنك.",
  },
] as const;

export function AtelierCallbackModal() {
  const {
    lang,
    callbackOpen,
    callbackPreselect,
    callbackPrefill,
    closeCallbackModal,
  } = useAtelier();
  const isAr = lang === "ar";

  const [step, setStep] = useState<1 | 2>(1);
  const [stepDir, setStepDir] = useState<1 | -1>(1);
  const [segment, setSegment] = useState<Segment>("B2C");
  const [trackId, setTrackId] = useState<string>(SPECIALTIES[0].id);
  const [range, setRange] = useState<string>("500K – 2M");
  const [targetAmountNote, setTargetAmountNote] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contactWindow, setContactWindow] = useState<string>("afternoon");
  const [consent, setConsent] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const goToStep = (next: 1 | 2) => {
    setStepDir(next >= step ? 1 : -1);
    setStep(next);
  };

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0 });
  }, [step, submittedRef, callbackOpen]);

  useEffect(() => {
    if (!callbackOpen) return;
    setSubmittedRef(null);
    setStepDir(1);

    if (callbackPrefill) {
      const matched = callbackPrefill.trackId
        ? resolveSpecialty(callbackPrefill.trackId)
        : SPECIALTIES.find((s) => s.segment === (callbackPrefill.segment ?? "B2C")) ??
          SPECIALTIES[0];
      setSegment(callbackPrefill.segment ?? matched.segment);
      setTrackId(matched.id);
      setRange(callbackPrefill.egpBracket ?? "500K – 2M");
      setTargetAmountNote(callbackPrefill.targetAmount ?? null);
      // If coming from GuidedJourneyModal with pre-filled goal + amount, jump directly to Step 2
      // (with a visible Edit button back to Step 1 so the user can review or adjust in 1 tap).
      setStep(callbackPrefill.fromJourney ? 2 : 1);
    } else if (callbackPreselect) {
      const matched = resolveSpecialty(callbackPreselect);
      setSegment(matched.segment);
      setTrackId(matched.id);
      setRange(matched.segment === "B2B" ? "2M – 10M" : "500K – 2M");
      setTargetAmountNote(null);
      setStep(1);
    } else {
      setSegment("B2C");
      setTrackId(SPECIALTIES[0].id);
      setRange("500K – 2M");
      setTargetAmountNote(null);
      setStep(1);
    }
  }, [callbackOpen, callbackPreselect, callbackPrefill]);

  useEffect(() => {
    if (!callbackOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCallbackModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [callbackOpen, closeCallbackModal]);

  const segmentTracks = useMemo(
    () => SPECIALTIES.filter((s) => s.segment === segment),
    [segment]
  );

  const selectedTrack = useMemo(
    () =>
      SPECIALTIES.find((s) => s.id === trackId) ??
      segmentTracks[0] ??
      SPECIALTIES[0],
    [trackId, segmentTracks]
  );

  const handleSegmentChange = (nextSeg: Segment) => {
    setSegment(nextSeg);
    const matching = SPECIALTIES.find((s) => s.segment === nextSeg);
    if (matching && selectedTrack.segment !== nextSeg) {
      setTrackId(matching.id);
    }
    if (nextSeg === "B2B" && range === "< 500K") {
      setRange("2M – 10M");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) return;
    const code = `MM-CAI-${Math.floor(100000 + Math.random() * 900000)}`;
    setStepDir(1);
    setSubmittedRef(code);
  };

  const activeRangeLabel =
    EGP_BRACKETS.find((b) => b.id === range)?.[lang] ?? range;

  const stepOffsetX = (isAr ? -18 : 18) * stepDir;
  const viewKey = submittedRef ? "confirmed" : `step-${step}`;

  return (
    <AnimatePresence>
      {callbackOpen && (
        <motion.div
          key="atelier-callback-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[85] flex items-end justify-center bg-[#060605]/86 p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="atelier-callback-title"
          data-lenis-prevent=""
          data-lenis-prevent-wheel=""
          data-lenis-prevent-touch=""
          onClick={closeCallbackModal}
        >
          <motion.div
            key="atelier-callback-sheet"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={SHEET_SPRING}
            className="relative flex max-h-[90dvh] sm:max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[30px] rounded-b-none border border-[#D8B159]/40 bg-[#0D0C09] shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:rounded-[28px]"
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

            {/* Top Header */}
            <div className="shrink-0 border-b border-[#F5F1E6]/10 px-5 pt-3 pb-4 sm:px-7 sm:pt-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {!submittedRef && (
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D8B159]">
                        {isAr ? "مكتب القاهرة للاستشارات" : "CAIRO ADVISORY INTAKE"}
                      </p>
                      <span className="tabular-nums-clean rounded-full border border-[#D8B159]/35 bg-[#16130C] px-2.5 py-0.5 text-[11px] font-bold text-[#E6D3A3]">
                        {step === 1
                          ? isAr
                            ? "خطوة ١ / ٢ · هدفك"
                            : "Step 1 / 2 · Your Goal"
                          : isAr
                            ? "خطوة ٢ / ٢ · بيانات القاهرة"
                            : "Step 2 / 2 · Cairo Contact"}
                      </span>
                    </div>
                  )}

                  <h2
                    id="atelier-callback-title"
                    className="mt-1.5 text-xl font-bold text-[#F5F1E6] sm:text-2xl"
                  >
                    {submittedRef
                      ? isAr
                        ? "تم تسجيل طلب الاستشارة بنجاح"
                        : "Cairo Consultation Request Logged"
                      : step === 1
                        ? isAr
                          ? "حدد قطاعك ومسار التمويل"
                          : "Start Your Bank-Ready Dossier"
                        : isAr
                          ? "بيانات التواصل مع مكتب القاهرة"
                          : "Your Cairo Contact Details"}
                  </h2>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={closeCallbackModal}
                  aria-label={isAr ? "إغلاق" : "Close modal"}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F5F1E6]/18 bg-[#15130E] text-[#F5F1E6] transition-colors hover:border-[#D8B159] hover:text-[#D8B159]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              {!submittedRef && (
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F5F1E6]/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#A87C22] via-[#E6D3A3] to-[#D8B159]"
                    initial={false}
                    animate={{ width: step === 1 ? "50%" : "100%" }}
                    transition={{ duration: 0.34, ease: STEP_EASE }}
                  />
                </div>
              )}
            </div>

            {/* Scrollable Sheet Body With Directional Step Transitions */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent=""
              data-lenis-prevent-wheel=""
              data-lenis-prevent-touch=""
              className="flex-1 min-h-0 overflow-x-hidden atelier-modal-scroll px-5 py-5 sm:px-7 sm:py-6"
            >
              <AnimatePresence mode="wait" initial={false}>
                {submittedRef ? (
                  <motion.div
                    key={viewKey}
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
                        <CheckCircle2 className="h-7 w-7" />
                      </motion.div>
                      <p className="mt-3 text-xs leading-relaxed text-[#F5F1E6]/78 sm:text-sm">
                        {isAr
                          ? "سيتواصل معك أحد مستشاري ماني ميكرز لمناقشة الأهلية ونطاق الأتعاب المكتوب بوضوح."
                          : "A Cairo advisory specialist will contact you to walk through eligibility criteria and written facilitation terms."}
                      </p>

                      <div className="mx-auto mt-4 max-w-xs rounded-2xl border border-[#D8B159]/40 bg-[#15130E] px-4 py-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6D3A3]">
                          {isAr ? "الرقم المرجعي للطلب" : "Dossier Reference"}
                        </p>
                        <p
                          dir="ltr"
                          className="tabular-nums-clean mt-1 text-xl font-extrabold text-[#D8B159]"
                        >
                          {submittedRef}
                        </p>
                        <p className="mt-1 text-[11px] text-[#F5F1E6]/65">
                          {selectedTrack.segment} · {selectedTrack.shortLabel[lang]} · {activeRangeLabel}
                        </p>
                      </div>
                    </div>

                    {/* 3-Step "What Happens Next" Customer Journey Timeline */}
                    <div className="rounded-2xl border border-[#F5F1E6]/12 bg-[#14120E] p-4 sm:p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D8B159]">
                        {isAr ? "ماذا يحدث بعد ذلك؟" : "WHAT HAPPENS NEXT"}
                      </p>
                      <ol className="mt-3.5 space-y-3">
                        {NEXT_STEPS.map((item, idx) => (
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
                  <motion.div
                    key={viewKey}
                    initial={{ opacity: 0, x: stepOffsetX }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -stepOffsetX }}
                    transition={{ duration: 0.24, ease: STEP_EASE }}
                    className="space-y-5"
                  >
                    {/* Step 1A: Tactile B2C / B2B Segmented Cards */}
                    <div>
                      <p className="text-xs font-bold text-[#E6D3A3]">
                        {isAr ? "١. اختر القطاع" : "1. Select Segment"}
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        {(["B2C", "B2B"] as const).map((seg) => {
                          const active = segment === seg;
                          return (
                            <motion.button
                              key={seg}
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleSegmentChange(seg)}
                              aria-pressed={active}
                              className={`flex min-h-[62px] cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-3 text-start transition-all ${
                                active
                                  ? "border-[#D8B159] bg-[#1C160C] text-[#F5F1E6] shadow-[0_10px_28px_rgba(216,177,89,0.14)]"
                                  : "border-[#F5F1E6]/12 bg-[#15130E] text-[#F5F1E6]/78 hover:border-[#D8B159]/45"
                              }`}
                            >
                              <span
                                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                  active
                                    ? "bg-[#D8B159] text-[#060605]"
                                    : "bg-[#0D0C09] text-[#D8B159]"
                                }`}
                              >
                                {seg === "B2C" ? (
                                  <User className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                  <Building2 className="h-4 w-4" aria-hidden="true" />
                                )}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-xs font-bold sm:text-sm">
                                  {seg === "B2C"
                                    ? isAr
                                      ? "الأفراد (B2C)"
                                      : "Individuals (B2C)"
                                    : isAr
                                      ? "الشركات (B2B)"
                                      : "Companies (B2B)"}
                                </span>
                                <span className="block truncate text-[10px] text-[#E6D3A3]/75">
                                  {seg === "B2C"
                                    ? isAr
                                      ? "سيارة · عقار · شخصي"
                                      : "Car · Home · Personal"
                                    : isAr
                                      ? "توسع · آلات · سيولة"
                                      : "SME · Capex · Trade"}
                                </span>
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 1B: Tap-to-Select Financing Track Pills (No Clunky Native Select!) */}
                    <div>
                      <p className="text-xs font-bold text-[#E6D3A3]">
                        {isAr ? "٢. اختر مسار التمويل المستهدف" : "2. Tap Your Financing Track"}
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {segmentTracks.map((item) => {
                          const active = item.id === selectedTrack.id;
                          return (
                            <motion.button
                              key={item.id}
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setTrackId(item.id)}
                              aria-pressed={active}
                              className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start transition-colors ${
                                active
                                  ? "border-[#D8B159] bg-[#D8B159]/16 text-[#F5F1E6]"
                                  : "border-[#F5F1E6]/12 bg-[#15130E] text-[#F5F1E6]/82 hover:border-[#D8B159]/45"
                              }`}
                            >
                              <span className="min-w-0">
                                <span className="block text-xs font-bold leading-snug">
                                  {item.title[lang]}
                                </span>
                                <span className="tabular-nums-clean mt-0.5 block text-[11px] font-semibold text-[#D8B159]">
                                  {item.egpRange[lang]}
                                </span>
                              </span>
                              <span
                                className={`h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                                  active
                                    ? "border-[#D8B159] bg-[#D8B159]"
                                    : "border-[#F5F1E6]/30"
                                }`}
                                aria-hidden="true"
                              />
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 1C: Tap-to-Select EGP Range Pills */}
                    <div>
                      <p className="text-xs font-bold text-[#E6D3A3]">
                        {isAr ? "٣. النطاق التمويلي التقديري (ج.م)" : "3. Target EGP Range"}
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {EGP_BRACKETS.map((b) => {
                          const active = range === b.id;
                          return (
                            <motion.button
                              key={b.id}
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => {
                                setRange(b.id);
                                setTargetAmountNote(null);
                              }}
                              aria-pressed={active}
                              className={`tabular-nums-clean min-h-[44px] cursor-pointer rounded-xl border px-3 text-xs font-bold transition-colors ${
                                active
                                  ? "border-[#D8B159] bg-[#D8B159] text-[#060605]"
                                  : "border-[#F5F1E6]/14 bg-[#15130E] text-[#E6D3A3] hover:border-[#D8B159]/50"
                              }`}
                            >
                              {b[lang]}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key={viewKey}
                    id="atelier-callback-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: stepOffsetX }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -stepOffsetX }}
                    transition={{ duration: 0.24, ease: STEP_EASE }}
                    className="space-y-4"
                  >
                    {/* Compact Goal Recap Bar + Back Button */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D8B159]/35 bg-[#16130C] px-3.5 py-2.5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#D8B159] px-2 py-0.5 text-[10px] font-extrabold text-[#060605]">
                            {segment}
                          </span>
                          <span className="truncate text-xs font-bold text-[#F5F1E6]">
                            {selectedTrack.title[lang]}
                          </span>
                        </div>
                        <p className="tabular-nums-clean mt-1 text-[11px] font-semibold text-[#E6D3A3]">
                          {targetAmountNote
                            ? isAr
                              ? `المبلغ المستهدف: ${Math.round(targetAmountNote).toLocaleString("en-US")} ج.م (${activeRangeLabel})`
                              : `Target: EGP ${Math.round(targetAmountNote).toLocaleString("en-US")} (${activeRangeLabel})`
                            : `${isAr ? "النطاق:" : "Range:"} ${activeRangeLabel}`}
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => goToStep(1)}
                        className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#D8B159]/40 bg-[#0D0C09] px-3 text-[11px] font-bold text-[#D8B159] transition-colors hover:bg-[#D8B159] hover:text-[#060605]"
                      >
                        <ArrowLeft className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
                        <span>{isAr ? "تعديل الهدف" : "Edit Goal"}</span>
                      </motion.button>
                    </div>

                    <p className="text-xs leading-relaxed text-[#F5F1E6]/70">
                      {isAr
                        ? "أدخل بيانات التواصل الأساسية فقط — لا نطلب رقم قومي أو أرقام حسابات بنكية عبر الإنترنت."
                        : "Basic contact details only — we never ask for National ID numbers or bank account credentials online."}
                    </p>

                    {/* Name & Egyptian Mobile */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cb-name"
                          className="block text-xs font-semibold text-[#E6D3A3]"
                        >
                          {isAr ? "الاسم الكامل *" : "Full Name *"}
                        </label>
                        <input
                          id="cb-name"
                          type="text"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isAr ? "مثال: كريم منصور" : "e.g. Karim Mansour"}
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cb-phone"
                          className="block text-xs font-semibold text-[#E6D3A3]"
                        >
                          {isAr ? "رقم الموبايل المصري *" : "Egyptian Mobile *"}
                        </label>
                        <input
                          id="cb-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+20 10X XXX XXXX"
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Optional Email */}
                    <div>
                      <label
                        htmlFor="cb-email"
                        className="block text-xs font-semibold text-[#E6D3A3]"
                      >
                        {isAr ? "البريد الإلكتروني (اختياري)" : "Email Address (Optional)"}
                      </label>
                      <input
                        id="cb-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-2.5 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                      />
                    </div>

                    {/* Preferred Contact Window Tap Pills */}
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6D3A3]">
                        <Clock className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                        <span>
                          {isAr ? "الوقت المفضل للتواصل (توقيت القاهرة)" : "Preferred Cairo Call Window"}
                        </span>
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {CONTACT_WINDOWS.map((win) => {
                          const active = contactWindow === win.id;
                          return (
                            <motion.button
                              key={win.id}
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              onClick={() => setContactWindow(win.id)}
                              aria-pressed={active}
                              className={`min-h-[44px] cursor-pointer rounded-xl border px-2 text-[11px] font-bold transition-colors sm:text-xs ${
                                active
                                  ? "border-[#D8B159] bg-[#D8B159] text-[#060605]"
                                  : "border-[#F5F1E6]/14 bg-[#15130E] text-[#E6D3A3] hover:border-[#D8B159]/50"
                              }`}
                            >
                              {win[lang]}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Privacy & Compliance Consent */}
                    <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-[#F5F1E6]/12 bg-[#15130E]/80 p-3.5 text-xs leading-relaxed text-[#F5F1E6]/82">
                      <input
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mm-check mt-0.5"
                      />
                      <span>
                        {isAr
                          ? "أُقر بأن ماني ميكرز مصر شريك تيسير واستشارات مستقل وليست بنكاً، وأن قرار الموافقة النهائي يخص البنك المموّل وحده."
                          : "I understand Money Makers Egypt is an independent facilitation partner (not a bank) and final credit approval rests solely with the lending bank."}
                      </span>
                    </label>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Thumb-Zone Footer */}
            <div className="shrink-0 border-t border-[#F5F1E6]/10 bg-[#0D0C09]/96 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-7">
              {submittedRef ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={closeCallbackModal}
                  className="atelier-gold-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-7 text-sm font-bold text-[#060605] transition-shadow hover:shadow-[0_10px_28px_rgba(216,177,89,0.4)]"
                >
                  <span className="relative z-10">{isAr ? "العودة للموقع" : "Return to Site"}</span>
                </motion.button>
              ) : step === 1 ? (
                <div className="flex items-center justify-between gap-3">
                  <span className="hidden items-center gap-1.5 text-[11px] text-[#E6D3A3]/75 sm:inline-flex">
                    <Lock className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                    <span>{isAr ? "بدون بيانات حساسة أونلاين" : "Zero sensitive IDs online"}</span>
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goToStep(2)}
                    className="atelier-gold-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-6 text-xs font-bold text-[#060605] transition-shadow hover:shadow-[0_10px_28px_rgba(216,177,89,0.4)] sm:w-auto sm:text-sm"
                  >
                    <span className="relative z-10">
                      {isAr ? "التالي: بيانات التواصل" : "Next: Your Contact Details"}
                    </span>
                    <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </motion.button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => goToStep(1)}
                    className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F5F1E6]/18 bg-[#15130E] px-4 text-xs font-bold text-[#E6D3A3] transition-colors hover:border-[#D8B159]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    <span>{isAr ? "رجوع" : "Back"}</span>
                  </motion.button>

                  <motion.button
                    type="submit"
                    form="atelier-callback-form"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="atelier-gold-shimmer inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-5 text-xs font-bold text-[#060605] shadow-[0_8px_24px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_10px_30px_rgba(216,177,89,0.44)] sm:flex-initial sm:px-6 sm:text-sm"
                  >
                    <span className="relative z-10">
                      {isAr ? "تأكيد استشارة القاهرة" : "Confirm Cairo Consultation"}
                    </span>
                    <Send className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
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
