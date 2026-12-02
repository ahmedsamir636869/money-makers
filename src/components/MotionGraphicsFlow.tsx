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
    label: { en: "Car Loan", ar: "قرض سيارة" },
    sub: { en: "300K – 4M", ar: "300 ألف – 4م" },
    cy: 74,
    pathD: "M 220 74 C 315 74, 330 170, 412 170",
  },
  {
    id: "home",
    label: { en: "Home Mortgage", ar: "تمويل عقاري" },
    sub: { en: "800K – 15M", ar: "800 ألف – 15م" },
    cy: 170,
    pathD: "M 220 170 C 310 170, 335 170, 412 170",
  },
  {
    id: "personal",
    label: { en: "Personal / Buyout", ar: "شخصي / مديونية" },
    sub: { en: "50K – 3M", ar: "50 ألف – 3م" },
    cy: 266,
    pathD: "M 220 266 C 315 266, 330 170, 412 170",
  },
];

const B2B_NODES: GoalNode[] = [
  {
    id: "wc",
    label: { en: "Working Capital", ar: "رأس مال عامل" },
    sub: { en: "1M – 25M+", ar: "1 – 25+ مليون" },
    cy: 74,
    pathD: "M 220 74 C 315 74, 330 170, 412 170",
  },
  {
    id: "machinery",
    label: { en: "Factory Machinery", ar: "آلات ومعدات" },
    sub: { en: "2M – 40M+", ar: "2 – 40+ مليون" },
    cy: 170,
    pathD: "M 220 170 C 310 170, 335 170, 412 170",
  },
  {
    id: "restructure",
    label: { en: "Debt Restructure", ar: "إعادة هيكلة" },
    sub: { en: "Bespoke Audit", ar: "دراسة مخصصة" },
    cy: 266,
    pathD: "M 220 266 C 315 266, 330 170, 412 170",
  },
];

const VAULT_PIPS = [
  { id: "id", label: { en: "ID", ar: "هوية" }, x: 432, y: 108 },
  { id: "inc", label: { en: "Income", ar: "دخل" }, x: 528, y: 108 },
  { id: "file", label: { en: "Bank File", ar: "ملف بنكي" }, x: 432, y: 232 },
  { id: "dbr", label: { en: "DBR", ar: "عبء دين" }, x: 528, y: 232 },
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

  const outPath = "M 548 170 C 630 170, 650 170, 718 170";

  return (
    <section
      aria-labelledby="capital-flow-heading"
      className="mx-auto max-w-[90rem] bg-[#060605] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      {/* Header Row: Concise Headline + Sector Switch + WCAG 2.2.2 Motion Pause Toggle */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D8B159]">
            {isAr ? "محرك الحركة التفاعلي" : "LIVE MOTION ENGINE"}
          </p>
          <h2
            id="capital-flow-heading"
            className="font-display text-3xl font-bold text-[#F7F4EC] sm:text-5xl"
          >
            {isAr ? "مسار ملفك إلى البنك" : "Capital Flow Engine"}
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
                  <span>{isAr ? "أفراد B2C" : "B2C Individuals"}</span>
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
                  <span>{isAr ? "شركات B2B" : "B2B Companies"}</span>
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
                  ? "تشغيل الحركة"
                  : "Play Motion"
                : isAr
                ? "إيقاف الحركة"
                : "Pause Motion"}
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
              <span className="text-[11px] text-[#D8B159] mm-tabular">
                {node.sub[lang]}
              </span>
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
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#D8B159]">
                <span className="h-2 w-2 rounded-full bg-[#D8B159]" aria-hidden="true" />
                <span>{isAr ? "٠١ · هدف التمويل المختار" : "01 · GOAL SELECTED"}</span>
              </span>
              <span className="tabular-nums-clean rounded-full border border-[#D8B159]/40 bg-[#0B0A08] px-2.5 py-0.5 text-[11px] font-bold text-[#E6D3A3]">
                {activeNode.sub[lang]}
              </span>
            </div>
            <p className="mt-2 text-lg font-extrabold text-[#F7F4EC]">
              {activeNode.label[lang]}
            </p>
            <p className="mt-0.5 text-xs text-[#E6D3A3]/75">
              {sector === "b2c"
                ? isAr
                  ? "مسار قطاع الأفراد · تنظيم مستندي مسبق"
                  : "B2C Individual Track · Pre-audited dossier"
                : isAr
                  ? "مسار قطاع الشركات · تجهيز للجنة الائتمان"
                  : "B2B Corporate Track · Credit-committee ready"}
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

          {/* Node 2: MM VAULT FILE AUDIT */}
          <div className="rounded-2xl border-2 border-[#D8B159]/75 bg-gradient-to-b from-[#1E180D] via-[#12100B] to-[#0B0A08] p-4 shadow-[0_18px_48px_rgba(216,177,89,0.14)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E6D3A3]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                <span>{isAr ? "٠٢ · خزنة ماني ميكرز" : "02 · MM VAULT FILE AUDIT"}</span>
              </span>
              <span className="rounded-full bg-[#D8B159] px-2.5 py-0.5 text-[10px] font-extrabold text-[#050504]">
                {isAr ? "٤ فحوصات" : "4 CHECKS"}
              </span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#F7F4EC]">
              {isAr
                ? "تدقيق المستندات ونسبة عبء الدين قبل التقديم"
                : "Pre-Underwriting Audit & DBR Alignment"}
            </p>

            {/* 4 Golden Check Chips */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {VAULT_PIPS.map((pip, idx) => (
                <div
                  key={pip.id}
                  className="flex items-center gap-2 rounded-xl border border-[#D8B159]/40 bg-[#0A0907]/90 px-3 py-2"
                >
                  <motion.span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#D8B159]"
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
                  <span className="text-xs font-bold text-[#F7F4EC]">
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

          {/* Node 3: CAIRO PARTNER BANKS */}
          <div className="rounded-2xl border border-[#D8B159]/55 bg-[#16130C] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#D8B159]">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isAr ? "٠٣ · البنوك المصرية الشريكة" : "03 · CAIRO PARTNER BANKS"}</span>
              </span>
              <span className="rounded-full border border-[#2A2518] bg-[#050504] px-2.5 py-0.5 text-[10px] font-bold text-[#E6D3A3]">
                {isAr ? "القرار حصري للبنك" : "Bank Solely Decides"}
              </span>
            </div>
            <p className="mt-2 text-base font-extrabold text-[#F7F4EC]">
              {isAr ? "التقديم والمتابعة حتى قرار البنك" : "Structured Submission to Bank Decision"}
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
                ? "ابدأ فحص ٣٠ ثانية الموجه لهذا المسار"
                : "Start 30s Guided Check for This Track"}
            </span>
            <ArrowRight className="relative z-10 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </motion.button>
        </div>

        {/* EXACT PRESERVED DESKTOP (>= 768px) HORIZONTAL 920x340 SVG ENGINE */}
        <div dir="ltr" className="hidden md:block">
          <svg
            viewBox="0 0 920 340"
            role="img"
            aria-label={
              isAr
                ? `رسم حركي يوضح تدفق ملف ${activeNode.label.ar} عبر خزنة موني ميكرز إلى قنوات البنوك المصرية`
                : `Animated capital flow diagram routing ${activeNode.label.en} through Money Makers File Vault to Cairo Banking Channels`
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
                    x="22"
                    y={node.cy - 28}
                    width="198"
                    height="56"
                    rx="14"
                    fill={active ? "#241D11" : "#12100C"}
                    stroke={active ? "#D8B159" : "#2A2518"}
                    strokeWidth={active ? "2" : "1.2"}
                  />
                  <circle
                    cx="44"
                    cy={node.cy}
                    r="5.5"
                    fill={active ? "#D8B159" : "#4A3916"}
                  />
                  <text
                    x="60"
                    y={node.cy - 3}
                    fill="#F7F4EC"
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    {node.label[lang]}
                  </text>
                  <text
                    x="60"
                    y={node.cy + 14}
                    fill={active ? "#D8B159" : "#B5AA92"}
                    fontSize="11"
                    fontWeight="600"
                  >
                    {node.sub[lang]}
                  </text>
                </g>
              );
            })}

            {/* Center: Orbiting Money Makers File Vault */}
            <g transform="translate(480 170)">
              {/* Outer Dashed Rotating Ring */}
              <motion.circle
                r="78"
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
                r="64"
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
                r="52"
                fill={`url(#${obsidianCoreId})`}
                stroke="#D8B159"
                strokeWidth="1.5"
              />
              <text
                x="0"
                y="-6"
                textAnchor="middle"
                fill="#D8B159"
                fontSize="15"
                fontWeight="800"
                letterSpacing="2"
              >
                MM VAULT
              </text>
              <text
                x="0"
                y="14"
                textAnchor="middle"
                fill="#F7F4EC"
                fontSize="10.5"
                fontWeight="600"
              >
                {isAr ? "تنظيم وتجهيز" : "FILE AUDIT"}
              </text>
            </g>

            {/* 4 Live Check Pips Around Vault */}
            {VAULT_PIPS.map((pip, idx) => (
              <g key={pip.id}>
                <rect
                  x={pip.x - 42}
                  y={pip.y - 14}
                  width="84"
                  height="28"
                  rx="14"
                  fill="#12100C"
                  stroke="#D8B159"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
                <motion.circle
                  cx={pip.x - 27}
                  cy={pip.y}
                  r="4"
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
                  x={pip.x + 6}
                  y={pip.y + 4}
                  textAnchor="middle"
                  fill="#F7F4EC"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {pip.label[lang]}
                </text>
              </g>
            ))}

            {/* Right: Cairo Banking Channels Node */}
            <g>
              <rect
                x="718"
                y="108"
                width="180"
                height="124"
                rx="18"
                fill="#16130C"
                stroke="#D8B159"
                strokeWidth="2"
              />
              <text
                x="808"
                y="146"
                textAnchor="middle"
                fill="#D8B159"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="1.4"
              >
                {isAr ? "القنوات البنكية" : "CAIRO BANKS"}
              </text>
              <text
                x="808"
                y="174"
                textAnchor="middle"
                fill="#F7F4EC"
                fontSize="15.5"
                fontWeight="800"
              >
                {isAr ? "قرار البنك" : "Bank Decision"}
              </text>
              <rect
                x="738"
                y="192"
                width="140"
                height="24"
                rx="12"
                fill="#050504"
                stroke="#2A2518"
              />
              <text
                x="808"
                y="208"
                textAnchor="middle"
                fill="#E6D3A3"
                fontSize="10"
                fontWeight="600"
              >
                {isAr ? "القرار حصري للبنك" : "Bank Solely Decides"}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Directly Below: Visual "Alone vs. Money Makers" Animated Split Graphic (Knot to Line) */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Left: Tangled Muted-Crimson Friction Loop */}
        <div className="rounded-2xl border border-[#2A2518] bg-[#12100C] p-5 sm:p-6">
          <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FCA5A5]">
              {isAr ? "التقديم بمفردك" : "APPLYING ALONE"}
            </span>
            <span className="text-xs font-semibold text-[#B5AA92]">
              {isAr ? "فروع · نواقص · تأخير" : "Branches · Gaps · Delays"}
            </span>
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
          <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D8B159]">
              {isAr ? "مع موني ميكرز" : "WITH MONEY MAKERS"}
            </span>
            <span className="text-xs font-semibold text-[#F7F4EC]">
              {isAr
                ? "01 استشارة ← 02 فحص ← 03 تقديم ← 04 متابعة"
                : "01 Scope → 02 Audit → 03 Submit → 04 Follow-Up"}
            </span>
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
