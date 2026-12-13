"use client";

import { useId, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Landmark,
  Pause,
  Play,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import type { Sector } from "@/data/howItWorksData";

interface GoalNode {
  id: string;
  label: { en: string; ar: string };
  sub: { en: string; ar: string };
  cy: number;
  pathD: string;
}

const B2C_NODES: GoalNode[] = [
  {
    id: "car",
    label: { en: "Car loan", ar: "تمويل السيارات" },
    sub: { en: "Individual Financing", ar: "تمويل الأفراد" },
    cy: 74,
    pathD: "M 238 74 C 315 74, 336 170, 412 170",
  },
  {
    id: "home",
    label: { en: "Property Financing", ar: "التمويل العقاري" },
    sub: { en: "Individual Financing", ar: "تمويل الأفراد" },
    cy: 170,
    pathD: "M 238 170 C 315 170, 336 170, 412 170",
  },
  {
    id: "personal",
    label: { en: "Personal Loan / Buyout", ar: "قرض شخصي أو شراء مديونية" },
    sub: { en: "Individual Financing", ar: "تمويل الأفراد" },
    cy: 266,
    pathD: "M 238 266 C 315 266, 336 170, 412 170",
  },
];

const B2B_NODES: GoalNode[] = [
  {
    id: "wc",
    label: { en: "Working Capital", ar: "تمويل رأس المال العامل" },
    sub: { en: "Business Financing", ar: "تمويل الشركات" },
    cy: 74,
    pathD: "M 238 74 C 315 74, 336 170, 412 170",
  },
  {
    id: "machinery",
    label: { en: "Machinery & Equipment", ar: "تمويل الماكينات والمعدات" },
    sub: { en: "Business Financing", ar: "تمويل الشركات" },
    cy: 170,
    pathD: "M 238 170 C 315 170, 336 170, 412 170",
  },
  {
    id: "restructure",
    label: { en: "Financial Challenges", ar: "شركات بتواجه تحديات مالية" },
    sub: { en: "Business Financing", ar: "تمويل الشركات" },
    cy: 266,
    pathD: "M 238 266 C 315 266, 336 170, 412 170",
  },
];

const VAULT_PIPS = [
  {
    id: "id",
    label: { en: "Identification", ar: "إثبات الهوية" },
    rx: 304,
    ry: 22,
    rw: 176,
    anchorX: 440,
    anchorY: 112,
    isTop: true,
  },
  {
    id: "inc",
    label: { en: "Income", ar: "إثبات الدخل" },
    rx: 492,
    ry: 22,
    rw: 176,
    anchorX: 520,
    anchorY: 112,
    isTop: true,
  },
  {
    id: "file",
    label: { en: "Bank Documents", ar: "المستندات البنكية" },
    rx: 288,
    ry: 286,
    rw: 184,
    anchorX: 440,
    anchorY: 228,
    isTop: false,
  },
  {
    id: "dbr",
    label: { en: "Debt Burden Ratio", ar: "نسبة الأقساط والالتزامات للدخل" },
    rx: 484,
    ry: 286,
    rw: 214,
    anchorX: 520,
    anchorY: 228,
    isTop: false,
  },
];

export function MotionGraphicsFlow() {
  const { lang, announce, openJourneyModal } = useAtelier();
  const isAr = lang === "ar";
  const prefersReduced = useReducedMotion();

  const [sector, setSector] = useState<Sector>("b2c");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const uid = useId();
  const goldStrokeId = `flow-gold-${uid}`;
  const obsidianCoreId = `flow-obsidian-${uid}`;
  const glowFilterId = `flow-glow-${uid}`;

  const nodes = sector === "b2c" ? B2C_NODES : B2B_NODES;
  const activeNode = nodes[selectedIdx] ?? nodes[0];
  const animateMotionActive = !paused && !prefersReduced;

  const outPath = "M 548 170 C 625 170, 645 170, 714 170";

  return (
    <section
      aria-labelledby="capital-flow-heading"
      className="mx-auto max-w-[90rem] bg-[#060605] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      {/* Header Row: Concise Headline + Sector Switch + WCAG 2.2.2 Motion Pause Toggle */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
        <div className="space-y-2">
          <p className="text-xs font-bold tracking-[0.12em] text-[#D8B159]">
            {isAr ? "دليل تفاعلي للتمويل" : "Interactive Financing Guide"}
          </p>
          <h2
            id="capital-flow-heading"
            className="font-display text-3xl font-bold text-[#F7F4EC] sm:text-5xl"
          >
            {isAr ? "رحلتك مع التمويل، خطوة بخطوة." : "Your Financing Journey"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* B2C / B2B Sector Switch With Spring-Gliding Gold Capsule (48px tactile on mobile) */}
          <LayoutGroup id={`flow-sector-${lang}`}>
            <div
              role="group"
              aria-label={isAr ? "اختر القطاع" : "Select financing sector"}
              className="relative grid w-full grid-cols-2 rounded-full border border-[#2A2518] bg-[#12100C] p-1 sm:inline-flex sm:w-auto"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSector("b2c");
                  setSelectedIdx(0);
                }}
                aria-pressed={sector === "b2c"}
                className={`relative inline-flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors md:min-h-10 ${
                  sector === "b2c"
                    ? "text-[#050504]"
                    : "text-[#E6D3A3] hover:text-[#F7F4EC]"
                }`}
              >
                {sector === "b2c" && (
                  <motion.span
                    layoutId="flow-sector-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[#D8B159] shadow-[0_6px_18px_rgba(216,177,89,0.32)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAr ? "تمويل الأفراد" : "Individual Financing"}</span>
                </span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSector("b2b");
                  setSelectedIdx(0);
                }}
                aria-pressed={sector === "b2b"}
                className={`relative inline-flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors md:min-h-10 ${
                  sector === "b2b"
                    ? "text-[#050504]"
                    : "text-[#E6D3A3] hover:text-[#F7F4EC]"
                }`}
              >
                {sector === "b2b" && (
                  <motion.span
                    layoutId="flow-sector-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[#D8B159] shadow-[0_6px_18px_rgba(216,177,89,0.32)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAr ? "تمويل الشركات" : "Business Financing"}</span>
                </span>
              </motion.button>
            </div>
          </LayoutGroup>

          {/* WCAG 2.2.2 Mandatory Pause / Play Control */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const next = !paused;
              setPaused(next);
              announce(
                next
                  ? isAr
                    ? "تم إيقاف حركة الرسم التفاعلي"
                    : "Flow animation paused"
                  : isAr
                  ? "تم تشغيل حركة الرسم التفاعلي"
                  : "Flow animation resumed"
              );
            }}
            aria-pressed={paused}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#2A2518] bg-[#12100C] px-4 text-xs font-semibold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F7F4EC]"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
            )}
            <span>
              {paused
                ? isAr
                  ? "شغّل العرض"
                  : "Play Animation"
                : isAr
                ? "وقّف العرض"
                : "Pause Animation"}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Goal Pill Quick Selectors (Single-Row Snap Pills on Mobile, Wrap on Desktop) */}
      <div className="mb-4 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 atelier-no-scrollbar md:flex-wrap md:overflow-visible md:pb-0">
        {nodes.map((node, idx) => {
          const active = idx === selectedIdx;
          return (
            <motion.button
              key={node.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={active}
              className={`inline-flex min-h-11 shrink-0 snap-start cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-all duration-200 md:min-h-10 ${
                active
                  ? "border-[#D8B159] bg-[#241D11] text-[#F7F4EC] shadow-[0_0_20px_rgba(216,177,89,0.16)]"
                  : "border-[#2A2518] bg-[#12100C] text-[#B5AA92] hover:border-[#544117] hover:text-[#F7F4EC]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  active ? "bg-[#D8B159] shadow-[0_0_8px_rgba(216,177,89,0.8)]" : "bg-[#544117]"
                }`}
                aria-hidden="true"
              />
              <span>{node.label[lang]}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Capital Flow Card: Vertical Mobile (< 768px) + Horizontal 920x340 SVG Desktop (>= 768px) */}
      <div className="relative overflow-hidden rounded-2xl border border-[#2A2518] bg-[#0B0A08] p-4 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(50% 60% at 52% 50%, rgba(216,177,89,0.22) 0%, rgba(168,124,34,0.08) 45%, rgba(5,5,4,0) 75%)",
          }}
        />

        {/* PURPOSE-BUILT MOBILE (< 768px) VERTICAL ARCHITECTURAL FLOW ENGINE */}
        <div className="relative z-10 flex flex-col items-stretch md:hidden">
          {/* Node 1: Active Goal Selected */}
          <div className="rounded-2xl border border-[#D8B159]/65 bg-[#19140B] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#D8B159]">
                <span className="h-2 w-2 rounded-full bg-[#D8B159]" aria-hidden="true" />
                <span>{isAr ? "01 | هدف التمويل" : "01 | Financing Goal"}</span>
              </span>
            </div>
            <p className="mt-2 text-lg font-extrabold text-[#F7F4EC]">
              {activeNode.label[lang]}
            </p>
            <p className="mt-0.5 text-xs text-[#E6D3A3]/82">
              {sector === "b2c"
                ? isAr
                  ? "تمويل الأفراد | مراجعة الطلب"
                  : "Individual Financing | Application Review"
                : isAr
                  ? "تمويل الشركات | مراجعة الطلب"
                  : "Business Financing | Application Review"}
            </p>
          </div>

          {/* Animated Vertical Golden Connector 1 -> 2 */}
          <div className="relative mx-auto flex h-10 w-8 items-center justify-center" aria-hidden="true">
            <div className="h-full w-[2px] bg-gradient-to-b from-[#D8B159] via-[#E6D3A3]/60 to-[#D8B159]" />
            {animateMotionActive && (
              <motion.span
                className="absolute h-2.5 w-2.5 rounded-full bg-[#F7F4EC] shadow-[0_0_10px_#D8B159]"
                animate={{ y: [-14, 14], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </div>

          {/* Node 2: Money Makers File Review | 4 Checks */}
          <div className="rounded-2xl border-2 border-[#D8B159]/75 bg-gradient-to-b from-[#1E180D] via-[#12100B] to-[#0B0A08] p-4 shadow-[0_18px_48px_rgba(216,177,89,0.14)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.04em] text-[#E6D3A3]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D8B159]" aria-hidden="true" />
                <span>
                  {isAr
                    ? "مراجعة الملف مع Money Makers | 4 نقاط أساسية"
                    : "Money Makers File Review | 4 Checks"}
                </span>
              </span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#F7F4EC]">
              {isAr
                ? "مراجعة وضعك المالي وقدرتك على السداد"
                : "Reviewing Your Profile and Repayment Capacity"}
            </p>

            {/* 4 Golden Check Chips */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {VAULT_PIPS.map((pip, idx) => (
                <div
                  key={pip.id}
                  className="flex items-start gap-2 rounded-xl border border-[#D8B159]/40 bg-[#0A0907]/90 px-3 py-2.5"
                >
                  <motion.span
                    className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#D8B159]"
                    animate={
                      animateMotionActive
                        ? { opacity: [0.45, 1, 0.45], scale: [0.9, 1.25, 0.9] }
                        : { opacity: 1, scale: 1 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      delay: idx * 0.4,
                    }}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold leading-snug text-[#F7F4EC]">
                    {pip.label[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Animated Vertical Golden Connector 2 -> 3 */}
          <div className="relative mx-auto flex h-10 w-8 items-center justify-center" aria-hidden="true">
            <div className="h-full w-[2px] bg-gradient-to-b from-[#D8B159] via-[#E6D3A3]/60 to-[#D8B159]" />
            {animateMotionActive && (
              <motion.span
                className="absolute h-2.5 w-2.5 rounded-full bg-[#D8B159] shadow-[0_0_10px_#D8B159]"
                animate={{ y: [-14, 14], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.5, delay: 0.45, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </div>

          {/* Node 3: Bank Submission */}
          <div className="rounded-2xl border border-[#D8B159]/55 bg-[#16130C] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.04em] text-[#D8B159]">
                <Landmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? "التقديم للبنك | القرار النهائي للبنك"
                    : "Bank Submission | Final Decision by the Bank"}
                </span>
              </span>
            </div>
            <p className="mt-2 text-base font-extrabold text-[#F7F4EC]">
              {isAr
                ? "من تقديم الملف لحد قرار البنك"
                : "From Application to Bank Decision"}
            </p>
          </div>

          {/* Direct 1-Tap Mobile Guided Check CTA */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => openJourneyModal(sector === "b2c" ? "B2C" : "B2B")}
            className="atelier-gold-shimmer mt-4 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-5 text-xs font-extrabold text-[#050504] shadow-[0_10px_28px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_12px_32px_rgba(216,177,89,0.42)]"
          >
            <span className="relative z-10">
              {isAr
                ? "ابدأ وحدد احتياجك للتمويل"
                : "Start Your 30-Second Financing Guide"}
            </span>
            <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </motion.button>
        </div>

        {/* DESKTOP (>= 768px) HORIZONTAL 920x340 SVG ENGINE + 3-STEP SUMMARY STRIP */}
        <div className="hidden md:block">
          <div dir="ltr">
            <svg
              viewBox="0 0 920 340"
              role="img"
              aria-label={
                isAr
                  ? `رسم حركي يوضح مراجعة ملف ${activeNode.label.ar} مع Money Makers حتى قرار البنك`
                  : `Animated financing journey diagram routing ${activeNode.label.en} through Money Makers File Review to Bank Decision`
              }
              className="relative z-10 h-auto w-full"
            >
              <defs>
                <linearGradient
                  id={goldStrokeId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#A87C22" />
                  <stop offset="50%" stopColor="#F5E6B8" />
                  <stop offset="100%" stopColor="#D8B159" />
                </linearGradient>
                <radialGradient id={obsidianCoreId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#241D11" />
                  <stop offset="100%" stopColor="#050504" />
                </radialGradient>
                <filter
                  id={glowFilterId}
                  x="-25%"
                  y="-25%"
                  width="150%"
                  height="150%"
                >
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle Technical Grid Lines */}
              <g stroke="#2A2518" strokeWidth="0.7" opacity="0.5">
                <line x1="0" y1="85" x2="920" y2="85" strokeDasharray="4 8" />
                <line x1="0" y1="170" x2="920" y2="170" strokeDasharray="4 8" />
                <line x1="0" y1="255" x2="920" y2="255" strokeDasharray="4 8" />
              </g>

              {/* Inactive Paths */}
              {nodes.map((node, idx) => (
                <path
                  key={`bg-${node.id}`}
                  d={node.pathD}
                  fill="none"
                  stroke={idx === selectedIdx ? "#4A3916" : "#2A2518"}
                  strokeWidth={idx === selectedIdx ? "3" : "1.5"}
                />
              ))}
              <path d={outPath} fill="none" stroke="#2A2518" strokeWidth="3" />

              {/* Active Luminous Input Path Draw-On */}
              <motion.path
                key={`active-${sector}-${activeNode.id}`}
                d={activeNode.pathD}
                fill="none"
                stroke={`url(#${goldStrokeId})`}
                strokeWidth="3.2"
                strokeLinecap="round"
                filter={`url(#${glowFilterId})`}
                initial={{ pathLength: prefersReduced ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />

              {/* Active Luminous Output Path Draw-On */}
              <motion.path
                key={`out-${sector}-${activeNode.id}`}
                d={outPath}
                fill="none"
                stroke={`url(#${goldStrokeId})`}
                strokeWidth="3.2"
                strokeLinecap="round"
                filter={`url(#${glowFilterId})`}
                initial={{ pathLength: prefersReduced ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              />

              {/* Traveling Glowing Pulse Particles */}
              {animateMotionActive && (
                <>
                  <circle r="5.5" fill="#F7F4EC" filter={`url(#${glowFilterId})`}>
                    <animateMotion
                      dur="2.2s"
                      repeatCount="indefinite"
                      path={activeNode.pathD}
                    />
                  </circle>
                  <circle r="5.5" fill="#D8B159" filter={`url(#${glowFilterId})`}>
                    <animateMotion
                      dur="1.9s"
                      begin="0.4s"
                      repeatCount="indefinite"
                      path={outPath}
                    />
                  </circle>
                </>
              )}

              {/* Left: 3 Selectable Goal Nodes */}
              {nodes.map((node, idx) => {
                const active = idx === selectedIdx;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedIdx(idx)}
                    style={{ cursor: "pointer" }}
                  >
                    <rect
                      x="14"
                      y={node.cy - 28}
                      width="224"
                      height="56"
                      rx="14"
                      fill={active ? "#241D11" : "#12100C"}
                      stroke={active ? "#D8B159" : "#2A2518"}
                      strokeWidth={active ? "2" : "1.2"}
                    />
                    <circle
                      cx="32"
                      cy={node.cy}
                      r="5"
                      fill={active ? "#D8B159" : "#4A3916"}
                    />
                    <text
                      x="46"
                      y={node.cy - 3}
                      fill="#F7F4EC"
                      fontSize={node.label[lang].length > 20 ? "11.5" : "12.8"}
                      fontWeight="700"
                    >
                      {node.label[lang]}
                    </text>
                    <text
                      x="46"
                      y={node.cy + 14}
                      fill={active ? "#D8B159" : "#B5AA92"}
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      {node.sub[lang]}
                    </text>
                  </g>
                );
              })}

              {/* Leader Hairlines From Vault To 4 Checks */}
              {VAULT_PIPS.map((pip) => (
                <line
                  key={`leader-${pip.id}`}
                  x1={pip.rx + pip.rw / 2}
                  y1={pip.isTop ? pip.ry + 30 : pip.ry}
                  x2={pip.anchorX}
                  y2={pip.anchorY}
                  stroke="#D8B159"
                  strokeOpacity="0.32"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
              ))}

              {/* Center: Orbiting Money Makers File Review Core */}
              <g transform="translate(480 170)">
                {/* Outer Dashed Rotating Ring */}
                <motion.circle
                  r="74"
                  fill="none"
                  stroke="#2A2518"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  animate={animateMotionActive ? { rotate: 360 } : { rotate: 0 }}
                  transition={{
                    repeat: Infinity,
                    duration: 24,
                    ease: "linear",
                  }}
                />
                {/* Inner Gold Arc Ring */}
                <motion.circle
                  r="62"
                  fill="none"
                  stroke={`url(#${goldStrokeId})`}
                  strokeWidth="2.4"
                  strokeDasharray="95 32 45 32"
                  animate={animateMotionActive ? { rotate: -360 } : { rotate: 0 }}
                  transition={{
                    repeat: Infinity,
                    duration: 16,
                    ease: "linear",
                  }}
                />
                {/* Obsidian-Bronze Core */}
                <circle
                  r="50"
                  fill={`url(#${obsidianCoreId})`}
                  stroke="#D8B159"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="-6"
                  textAnchor="middle"
                  fill="#D8B159"
                  fontSize="10.2"
                  fontWeight="800"
                  letterSpacing="0.5"
                >
                  MONEY MAKERS
                </text>
                <text
                  x="0"
                  y="14"
                  textAnchor="middle"
                  fill="#F7F4EC"
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {isAr ? "مراجعة الملف" : "File Review"}
                </text>
              </g>

              {/* 4 Live Check Pips Around Core */}
              {VAULT_PIPS.map((pip, idx) => (
                <g key={pip.id}>
                  <rect
                    x={pip.rx}
                    y={pip.ry}
                    width={pip.rw}
                    height="30"
                    rx="15"
                    fill="#12100C"
                    stroke="#D8B159"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  <motion.circle
                    cx={pip.rx + 14}
                    cy={pip.ry + 15}
                    r="3.8"
                    fill="#D8B159"
                    animate={
                      animateMotionActive
                        ? { opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }
                        : { opacity: 1, scale: 1 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      delay: idx * 0.45,
                    }}
                  />
                  <text
                    x={pip.rx + pip.rw / 2 + 6}
                    y={pip.ry + 19}
                    textAnchor="middle"
                    fill="#F7F4EC"
                    fontSize={isAr && pip.id === "dbr" ? "9.5" : "10.5"}
                    fontWeight="700"
                  >
                    {pip.label[lang]}
                  </text>
                </g>
              ))}

              {/* Right: Bank Submission Node */}
              <g>
                <rect
                  x="714"
                  y="98"
                  width="192"
                  height="144"
                  rx="18"
                  fill="#16130C"
                  stroke="#D8B159"
                  strokeWidth="2"
                />
                <text
                  x="810"
                  y="130"
                  textAnchor="middle"
                  fill="#D8B159"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="0.8"
                >
                  {isAr ? "التقديم للبنك" : "Bank Submission"}
                </text>
                <text
                  x="810"
                  y="158"
                  textAnchor="middle"
                  fill="#F7F4EC"
                  fontSize="13.5"
                  fontWeight="800"
                >
                  {isAr ? "من تقديم الملف" : "From Application"}
                </text>
                <text
                  x="810"
                  y="177"
                  textAnchor="middle"
                  fill="#F7F4EC"
                  fontSize="13.5"
                  fontWeight="800"
                >
                  {isAr ? "لحد قرار البنك" : "to Bank Decision"}
                </text>
                <rect
                  x="726"
                  y="196"
                  width="168"
                  height="26"
                  rx="13"
                  fill="#050504"
                  stroke="#2A2518"
                />
                <text
                  x="810"
                  y="213"
                  textAnchor="middle"
                  fill="#E6D3A3"
                  fontSize={isAr ? "10.5" : "9.5"}
                  fontWeight="600"
                >
                  {isAr ? "القرار النهائي للبنك" : "Final Decision by the Bank"}
                </text>
              </g>
            </svg>
          </div>

          {/* Desktop 3-Step Summary Strip & Guided CTA */}
          <div className="relative z-10 mt-5 grid grid-cols-3 gap-4 border-t border-[#2A2518] pt-5">
            <div className="rounded-xl border border-[#2A2518] bg-[#12100C]/90 p-3.5">
              <p className="text-[11px] font-bold text-[#D8B159]">
                {isAr ? "01 | هدف التمويل" : "01 | Financing Goal"}
              </p>
              <p className="mt-1 text-sm font-bold text-[#F7F4EC]">
                {activeNode.label[lang]}
              </p>
              <p className="mt-0.5 text-xs text-[#E6D3A3]/78">
                {sector === "b2c"
                  ? isAr
                    ? "تمويل الأفراد | مراجعة الطلب"
                    : "Individual Financing | Application Review"
                  : isAr
                    ? "تمويل الشركات | مراجعة الطلب"
                    : "Business Financing | Application Review"}
              </p>
            </div>

            <div className="rounded-xl border border-[#D8B159]/35 bg-[#16130C]/90 p-3.5">
              <p className="text-[11px] font-bold text-[#D8B159]">
                {isAr
                  ? "مراجعة الملف مع Money Makers | 4 نقاط أساسية"
                  : "Money Makers File Review | 4 Checks"}
              </p>
              <p className="mt-1 text-sm font-bold text-[#F7F4EC]">
                {isAr
                  ? "مراجعة وضعك المالي وقدرتك على السداد"
                  : "Reviewing Your Profile and Repayment Capacity"}
              </p>
            </div>

            <div className="rounded-xl border border-[#2A2518] bg-[#12100C]/90 p-3.5">
              <p className="text-[11px] font-bold text-[#D8B159]">
                {isAr
                  ? "التقديم للبنك | القرار النهائي للبنك"
                  : "Bank Submission | Final Decision by the Bank"}
              </p>
              <p className="mt-1 text-sm font-bold text-[#F7F4EC]">
                {isAr
                  ? "من تقديم الملف لحد قرار البنك"
                  : "From Application to Bank Decision"}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-5 flex justify-end">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openJourneyModal(sector === "b2c" ? "B2C" : "B2B")}
              className="atelier-gold-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-6 text-xs font-extrabold text-[#050504] shadow-[0_10px_28px_rgba(216,177,89,0.28)] transition-shadow hover:shadow-[0_12px_32px_rgba(216,177,89,0.42)]"
            >
              <span className="relative z-10">
                {isAr
                  ? "ابدأ وحدد احتياجك للتمويل"
                  : "Start Your 30-Second Financing Guide"}
              </span>
              <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Directly Below: Visual "Applying Independently vs. With Money Makers" Animated Split Graphic */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Left: Tangled Muted-Crimson Friction Loop */}
        <div className="rounded-2xl border border-[#2A2518] bg-[#12100C] p-5 sm:p-6">
          <div className="flex flex-col items-start gap-1.5">
            <span className="text-xs font-bold tracking-[0.08em] text-[#FCA5A5]">
              {isAr ? "لو بتقدم بنفسك" : "Applying Independently"}
            </span>
            <p className="text-xs font-medium leading-relaxed text-[#B5AA92]">
              {isAr
                ? "بتقارن شروط البنوك، وبتجهز الورق وبتتابع طلبك بنفسك."
                : "Comparing bank requirements, preparing documents and following up independently."}
            </p>
          </div>
          <svg
            viewBox="0 0 420 96"
            className="mt-4 h-20 w-full"
            aria-hidden="true"
          >
            <motion.path
              d="M 16 54 C 70 6, 110 92, 140 34 C 172 -10, 128 88, 210 58 C 282 32, 232 8, 295 72 C 335 95, 360 22, 402 48"
              fill="none"
              stroke="#B95C5C"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 5"
              initial={{ pathLength: prefersReduced ? 1 : 0.25 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
            <circle cx="140" cy="34" r="4.5" fill="#F87171" />
            <circle cx="210" cy="58" r="4.5" fill="#F87171" />
            <circle cx="295" cy="72" r="4.5" fill="#F87171" />
          </svg>
        </div>

        {/* Right: Single Crisp Champagne-Gold Vector Arc across 4 Glowing Steps */}
        <div className="rounded-2xl border border-[#D8B159]/45 bg-[#16130C]/90 p-5 sm:p-6">
          <div className="flex flex-col items-start gap-1.5">
            <span className="text-xs font-bold tracking-[0.08em] text-[#D8B159]">
              {isAr ? "مع Money Makers" : "With Money Makers"}
            </span>
            <p className="text-xs font-medium leading-relaxed text-[#F7F4EC]">
              {isAr
                ? "بندرس وضعك، ونراجع ملفك، ونساعدك في التقديم والمتابعة."
                : "Assess your profile, review your documents, submit and follow up."}
            </p>
          </div>
          <svg
            viewBox="0 0 420 96"
            className="mt-4 h-20 w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={`${goldStrokeId}-arc`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#A87C22" />
                <stop offset="50%" stopColor="#F5E6B8" />
                <stop offset="100%" stopColor="#D8B159" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 24 62 Q 210 18 396 62"
              fill="none"
              stroke={`url(#${goldStrokeId}-arc)`}
              strokeWidth="3.2"
              strokeLinecap="round"
              initial={{ pathLength: prefersReduced ? 1 : 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
            {[
              { x: 28, y: 61, n: "01" },
              { x: 148, y: 42, n: "02" },
              { x: 272, y: 42, n: "03" },
              { x: 392, y: 61, n: "04" },
            ].map((pt) => (
              <g key={pt.n}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="11"
                  fill="#050504"
                  stroke="#D8B159"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={pt.y + 3.5}
                  textAnchor="middle"
                  fill="#F7F4EC"
                  fontSize="9"
                  fontWeight="700"
                >
                  {pt.n}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
