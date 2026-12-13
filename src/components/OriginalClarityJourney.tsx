"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, PhoneCall } from "lucide-react";
import { CLARITY_STAGES } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

const JOURNEY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Interpolates 4 tangled Bezier strands (p = 0) into 4 aligned parallel tracks (p = 1)
const TARGET_Y = [26, 58, 90, 122];
const TANGLED_CP1_Y = [132, 12, 140, 18];
const TANGLED_CP2_Y = [14, 138, 16, 132];
const TANGLED_START_Y = [96, 22, 128, 48];

function buildStrandPath(index: number, p: number): string {
  const ease = 1 - Math.pow(1 - p, 2.2);
  const sy = TANGLED_START_Y[index] + (TARGET_Y[index] - TANGLED_START_Y[index]) * ease;
  const ey = TARGET_Y[index];
  const cp1y = TANGLED_CP1_Y[index] + (TARGET_Y[index] - TANGLED_CP1_Y[index]) * ease;
  const cp2y = TANGLED_CP2_Y[index] + (TARGET_Y[index] - TANGLED_CP2_Y[index]) * ease;
  return `M 16 ${sy.toFixed(1)} C 145 ${cp1y.toFixed(1)}, 275 ${cp2y.toFixed(1)}, 404 ${ey.toFixed(1)}`;
}

export function OriginalClarityJourney() {
  const { lang, openJourneyModal } = useAtelier();
  const isAr = lang === "ar";
  const [activeStage, setActiveStage] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const beaconRefs = useRef<Array<SVGCircleElement | null>>([]);
  const pctLabelRef = useRef<HTMLSpanElement | null>(null);
  const activeStageRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight * 0.72);
      const raw = (window.innerHeight * 0.36 - rect.top) / travel;
      const p = prefersReduced ? 1 : Math.min(1, Math.max(0, raw));

      for (let i = 0; i < 4; i++) {
        const pathEl = pathRefs.current[i];
        if (pathEl) {
          pathEl.setAttribute("d", buildStrandPath(i, p));
        }
        const dotEl = beaconRefs.current[i];
        if (dotEl) {
          const lit = p >= i * 0.25;
          dotEl.setAttribute("fill", lit ? "#D8B159" : "#1E180F");
          dotEl.setAttribute("r", lit ? "5.5" : "4");
        }
      }

      if (pctLabelRef.current) {
        pctLabelRef.current.textContent = `${Math.round(p * 100)}%`;
      }

      const stageIdx = Math.min(3, Math.max(0, Math.floor(p * 3.99)));
      if (stageIdx !== activeStageRef.current) {
        activeStageRef.current = stageIdx;
        setActiveStage(stageIdx);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToStage = (stageIndex: string, idx: number) => {
    setActiveStage(idx);
    const target = document.getElementById(`clarity-stage-${stageIndex}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="atelier-velvet-surface relative border-t border-[#D8B159]/22 py-20 text-[#F5F1E6] sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Architectural Sculpture & Scroll-Reactive SVG */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
              {isAr
                ? "رحلة التمويل | 4 مراحل"
                : "Your Financing Journey | 4 Stages"}
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#F5F1E6] sm:text-5xl">
              {isAr ? (
                <>
                  <span>من أول ما نفهم احتياجك</span>{" "}
                  <span className="block text-[#D8B159]">لحد قرار البنك.</span>
                </>
              ) : (
                <>
                  <span>From Understanding Your Needs</span>{" "}
                  <span className="font-serif italic block font-semibold text-[#D8B159]">
                    to the Bank’s Decision
                  </span>
                </>
              )}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#F5F1E6]/78">
              {isAr
                ? "اعرف إزاي بندرس وضعك المالي، ونجهز طلب التمويل، ونتابعه مع البنك."
                : "Explore how we assess your profile, prepare your application, and follow up with the bank."}
            </p>

            {/* Framed Sculpture Plate: Four Ascending Champagne-Gold Monoliths */}
            <div className="mt-7 overflow-hidden rounded-[24px] border border-[#D8B159]/35 bg-[#090806] shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/atelier-gold-monoliths.jpg"
                  alt={
                    isAr
                      ? "أربعة أعمدة ذهبية متدرجة على قاعدة رخام أوبسيديان داكن ترمز لمراحل التمويل الأربعة"
                      : "Four ascending brushed champagne-gold monoliths resting on a dark sculpted obsidian marble plinth"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              {/* Scroll-Reactive Knot-to-Clarity SVG Diagram */}
              <div className="border-t border-[#D8B159]/22 bg-[#090806] p-4 sm:p-5">
                <div className="flex items-center justify-between text-xs font-semibold tracking-[0.08em]">
                  <span className="text-[#E6D3A3]">
                    {isAr ? "مراحل تجهيز الطلب" : "Application Progress"}
                  </span>
                  <span
                    ref={pctLabelRef}
                    dir="ltr"
                    className="tabular-nums-clean text-[#D8B159]"
                  >
                    0%
                  </span>
                </div>

                <svg
                  viewBox="0 0 420 148"
                  className="mt-2.5 h-32 w-full"
                  aria-hidden="true"
                >
                  {/* Subtle vertical guides */}
                  <line x1="16" y1="14" x2="16" y2="134" stroke="#E6D3A3" strokeOpacity="0.14" strokeDasharray="3 4" />
                  <line x1="210" y1="14" x2="210" y2="134" stroke="#E6D3A3" strokeOpacity="0.14" strokeDasharray="3 4" />
                  <line x1="404" y1="14" x2="404" y2="134" stroke="#D8B159" strokeOpacity="0.35" />

                  {[0, 1, 2, 3].map((i) => (
                    <g key={i}>
                      <path
                        ref={(el) => {
                          pathRefs.current[i] = el;
                        }}
                        d={buildStrandPath(i, 0)}
                        fill="none"
                        stroke={i % 2 === 0 ? "#D8B159" : "#E6D3A3"}
                        strokeOpacity={i % 2 === 0 ? 0.95 : 0.72}
                        strokeWidth={i === activeStage ? 2.6 : 1.75}
                        strokeLinecap="round"
                      />
                      <circle
                        ref={(el) => {
                          beaconRefs.current[i] = el;
                        }}
                        cx="404"
                        cy={TARGET_Y[i]}
                        r="4"
                        fill="#1E180F"
                        stroke="#D8B159"
                        strokeWidth="1.5"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>

          {/* Right 4 Sculpted Architectural Stage Cards */}
          <div className="space-y-6 lg:col-span-7">
            {/* Compact Sticky Mobile Stage Progress Pill Bar (< 1024px) */}
            <div className="sticky top-[74px] z-30 lg:hidden">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#D8B159]/38 bg-[#090806]/94 px-3 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.72)] backdrop-blur-xl">
                <span className="text-[11px] font-bold tracking-[0.04em] text-[#E6D3A3]">
                  {isAr ? "مراحل تجهيز الطلب" : "Application Progress"}
                </span>
                <div className="flex items-center gap-1.5">
                  {CLARITY_STAGES.map((stage, idx) => {
                    const isCurrent = idx === activeStage;
                    const isPassed = idx < activeStage;
                    return (
                      <button
                        key={stage.index}
                        type="button"
                        onClick={() => jumpToStage(stage.index, idx)}
                        aria-current={isCurrent ? "step" : undefined}
                        className={`tabular-nums-clean min-h-[36px] min-w-[44px] cursor-pointer rounded-xl px-2.5 text-xs font-extrabold transition-all ${
                          isCurrent
                            ? "bg-[#D8B159] text-[#060605] shadow-[0_4px_14px_rgba(216,177,89,0.35)]"
                            : isPassed
                              ? "border border-[#D8B159]/45 bg-[#1B160D] text-[#D8B159]"
                              : "border border-[#F5F1E6]/14 bg-[#12100C] text-[#E6D3A3]/70"
                        }`}
                      >
                        {stage.index}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {CLARITY_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStage;
              return (
                <motion.article
                  key={stage.index}
                  id={`clarity-stage-${stage.index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{ duration: 0.5, ease: JOURNEY_EASE }}
                  className={`atelier-card-sheen group relative scroll-mt-36 overflow-hidden rounded-[26px] border p-6 transition-all duration-500 sm:p-8 ${
                    isCurrent
                      ? "border-[#D8B159]/72 bg-[#060605]/76 shadow-[0_24px_65px_rgba(0,0,0,0.48),0_0_28px_rgba(216,177,89,0.12)]"
                      : "border-[#F5F1E6]/14 bg-[#060605]/42 hover:border-[#D8B159]/42 hover:bg-[#060605]/58"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/80 to-transparent transition-opacity duration-500 ${
                      isCurrent ? "opacity-100" : "opacity-0 group-hover:opacity-65"
                    }`}
                  />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] transition-colors duration-300 ${
                        isCurrent
                          ? "bg-[#D8B159] text-[#060605] shadow-[0_4px_16px_rgba(216,177,89,0.3)]"
                          : "border border-[#D8B159]/35 bg-[#16130C] text-[#E6D3A3]"
                      }`}
                    >
                      {stage.tag[lang]}
                    </span>
                    <span className="font-serif italic text-3xl font-semibold text-[#D8B159]/85 transition-transform duration-300 group-hover:scale-105">
                      {stage.index}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-4 text-2xl font-bold text-[#F5F1E6] sm:text-[26px]">
                    {stage.title[lang]}
                  </h3>

                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#F5F1E6]/82 sm:text-base">
                    {stage.summary[lang]}
                  </p>

                  {stage.image && stage.imageAlt && (
                    <div className="relative z-10 mt-5 h-48 w-full overflow-hidden rounded-2xl border border-[#D8B159]/24 sm:h-56">
                      <Image
                        src={stage.image}
                        alt={stage.imageAlt[lang]}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div className="relative z-10 mt-5 flex items-center gap-2 border-t border-[#F5F1E6]/12 pt-4 text-xs font-medium text-[#E6D3A3]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B159] ${
                        isCurrent ? "atelier-beacon-pulse" : ""
                      }`}
                    />
                    <span>{stage.deliverable[lang]}</span>
                  </div>
                </motion.article>
              );
            })}

            {/* Crisp Conversion Card Directly Below Stage 04 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, ease: JOURNEY_EASE }}
              className="atelier-card-sheen atelier-gold-border-glow relative overflow-hidden rounded-[26px] border border-[#D8B159]/55 bg-gradient-to-br from-[#1B160D] via-[#110F0A] to-[#080705] p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="atelier-specular-beam pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/85 to-transparent"
              />
              <div className="relative z-10 flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#D8B159]">
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? "الخطوة الأولى | دليل في 30 ثانية"
                    : "Step 01 | 30-Second Guide"}
                </span>
              </div>
              <h3 className="relative z-10 mt-2.5 text-2xl font-bold text-[#F5F1E6]">
                {isAr
                  ? "جاهز تبدأ أول خطوة؟"
                  : "Ready to Take the First Step?"}
              </h3>
              <p className="relative z-10 mt-2 text-xs leading-relaxed text-[#E6D3A3]/82 sm:text-sm">
                {isAr
                  ? "حدد نوع التمويل اللي محتاجه واطلب مكالمة من فريقنا، من غير تسجيل حساب أو إدخال رقمك القومي."
                  : "Choose your profile and financing goal, then request a call from our team. No account registration or national ID required."}
              </p>

              <div className="relative z-10 mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openJourneyModal()}
                  className="atelier-gold-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-6 text-xs font-extrabold text-[#060605] shadow-[0_10px_28px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_12px_34px_rgba(216,177,89,0.44)] sm:w-auto sm:text-sm"
                >
                  <span className="relative z-10">
                    {isAr ? "ابدأ دلوقتي" : "Start Your Financing Guide"}
                  </span>
                  <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </motion.button>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D8B159]/45 bg-[#0D0C09] px-5 text-xs font-bold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6] sm:w-auto sm:text-sm"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                  <span>{isAr ? "تواصل مع فريقنا" : "Contact Our Team"}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
