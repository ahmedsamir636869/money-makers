"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  User,
} from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const QUADRANTS = [
  {
    num: "01",
    caseId: "car-loan",
    image: "/images/b2c-car-loan.jpg",
    alt: {
      en: "Luxury automobile in Cairo dusk glow",
      ar: "سيارة فاخرة في إضاءة غروب القاهرة",
    },
    tag: { en: "Car Financing", ar: "تمويل السيارات" },
    bracket: { en: "Individuals (B2C)", ar: "الأفراد" },
  },
  {
    num: "02",
    caseId: "company-growth",
    image: "/images/mg-logistics-expansion.jpg",
    alt: {
      en: "Aerial view of New Cairo corporate campus and fleet",
      ar: "لقطة جوية لمجمع شركات وأسطول نقل بالقاهرة الجديدة",
    },
    tag: { en: "Business Expansion", ar: "تمويل توسعات الشركات" },
    bracket: { en: "Businesses (B2B)", ar: "الشركات" },
  },
  {
    num: "03",
    caseId: "home-mortgage",
    image: "/images/b2c-mortgage-home.jpg",
    alt: {
      en: "Contemporary Egyptian architectural residence at golden hour",
      ar: "وحدة سكنية حديثة في مصر بإضاءة الغروب",
    },
    tag: { en: "Property Financing", ar: "التمويل العقاري" },
    bracket: { en: "Individuals (B2C)", ar: "الأفراد" },
  },
  {
    num: "04",
    caseId: "factory-machinery",
    image: "/images/b2b-machinery-factory.jpg",
    alt: {
      en: "Automated industrial machinery line inside modern factory",
      ar: "خط إنتاج ومعدات صناعية داخل مصنع حديث",
    },
    tag: { en: "Factory Machinery", ar: "تمويل معدات المصانع" },
    bracket: { en: "Businesses (B2B)", ar: "الشركات" },
  },
] as const;

export function ElenaHeroCollage() {
  const { lang, openCaseModal, openCallbackModal, openJourneyModal } = useAtelier();
  const isAr = lang === "ar";

  const trackRef = useRef<HTMLElement | null>(null);
  const heroFrameRef = useRef<HTMLDivElement | null>(null);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const quadLayerRef = useRef<HTMLDivElement | null>(null);
  const quadGridRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeSlide, setActiveSlide] = useState(0);

  const [isDesktop, setIsDesktop] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [heroPassThrough, setHeroPassThrough] = useState(false);

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setIsDesktop(desktopMq.matches);
      setPrefersReduced(reducedMq.matches);
    };

    sync();
    desktopMq.addEventListener("change", sync);
    reducedMq.addEventListener("change", sync);

    return () => {
      desktopMq.removeEventListener("change", sync);
      reducedMq.removeEventListener("change", sync);
    };
  }, []);

  const isReduced = prefersReduced;
  const enableScrollCinema = isDesktop && !isReduced;

  useEffect(() => {
    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      const track = trackRef.current;
      const heroFrame = heroFrameRef.current;
      const heroText = heroTextRef.current;
      const quadLayer = quadLayerRef.current;
      const quadGrid = quadGridRef.current;
      const crest = crestRef.current;

      if (!enableScrollCinema || !track) {
        if (heroText) {
          heroText.style.opacity = "";
          heroText.style.visibility = "";
        }
        if (heroFrame) {
          heroFrame.style.transform = "";
          heroFrame.style.borderRadius = "";
          heroFrame.style.opacity = "";
          heroFrame.style.visibility = "";
          heroFrame.style.pointerEvents = "";
          heroFrame.removeAttribute("aria-hidden");
        }
        if (quadLayer) {
          quadLayer.style.opacity = "";
          quadLayer.style.visibility = "";
          quadLayer.style.pointerEvents = "";
        }
        if (quadGrid) {
          quadGrid.style.transform = "";
        }
        if (crest) {
          crest.style.opacity = "";
          crest.style.visibility = "";
          crest.style.transform = "";
        }
        setHeroPassThrough((prev) => (prev ? false : prev));
        return;
      }

      const rect = track.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / travel));
      const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

      // Hero text (fades out cleanly before frame shrinks small)
      if (heroText) {
        const textOp = 1 - clamp01(p / 0.18);
        heroText.style.opacity = String(textOp);
        heroText.style.visibility = p >= 0.19 ? "hidden" : "visible";
      }

      // Hero frame (shrinks & dissolves monotonically to 0 at p = 0.44 and stays hidden)
      const passThrough = p >= 0.34;
      if (heroFrame) {
        const heroScale = 1 - 0.52 * clamp01(p / 0.44);
        const heroRadius = 28 * clamp01(p / 0.34);
        const heroOp = 1 - clamp01((p - 0.18) / 0.26);
        const isHidden = p >= 0.44;

        heroFrame.style.transform = `scale3d(${heroScale}, ${heroScale}, 1)`;
        heroFrame.style.borderRadius = `${heroRadius}px`;

        if (isHidden) {
          heroFrame.style.opacity = "0";
          heroFrame.style.visibility = "hidden";
          heroFrame.style.pointerEvents = "none";
          heroFrame.setAttribute("aria-hidden", "true");
        } else {
          heroFrame.style.opacity = String(heroOp);
          heroFrame.style.visibility = "visible";
          heroFrame.style.pointerEvents = passThrough ? "none" : "auto";
          heroFrame.removeAttribute("aria-hidden");
        }
      }

      setHeroPassThrough((prev) => (prev === passThrough ? prev : passThrough));

      // 4-Quadrant layer & grid (reaches exact opacity 1 at p = 0.44 and holds through p = 1.00)
      const quadOp = clamp01((p - 0.14) / 0.3);
      const quadScale = 1.05 - 0.05 * clamp01((p - 0.14) / 0.36);

      if (quadLayer) {
        quadLayer.style.opacity = String(quadOp);
        quadLayer.style.visibility = quadOp <= 0.005 ? "hidden" : "visible";
        quadLayer.style.pointerEvents = passThrough ? "auto" : "none";
      }

      if (quadGrid) {
        quadGrid.style.transform = `scale3d(${quadScale}, ${quadScale}, 1)`;
      }

      // Center 52x52 MM crest (fades in inside the 4-corner gap after hero is fully hidden)
      if (crest) {
        const crestOp = clamp01((p - 0.46) / 0.12);
        const crestScale = 0.85 + 0.15 * crestOp;
        crest.style.opacity = String(crestOp);
        crest.style.visibility = crestOp <= 0.005 ? "hidden" : "visible";
        crest.style.transform = `translate3d(-50%, -50%, 0) scale3d(${crestScale}, ${crestScale}, 1)`;
      }
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyProgress);
    };

    applyProgress();

    if (!enableScrollCinema) {
      return () => {
        if (rafId !== 0) window.cancelAnimationFrame(rafId);
      };
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      ro = new ResizeObserver(schedule);
      ro.observe(trackRef.current);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
    };
  }, [enableScrollCinema, lang]);

  // Track mobile carousel active slide cleanly in both LTR & RTL
  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const containerCenter = cRect.left + cRect.width / 2;

    let closestIdx = 0;
    let minDistance = Infinity;
    slideRefs.current.forEach((node, idx) => {
      if (!node) return;
      const r = node.getBoundingClientRect();
      const cardCenter = r.left + r.width / 2;
      const dist = Math.abs(cardCenter - containerCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveSlide((prev) => (prev === closestIdx ? prev : closestIdx));
  };

  const scrollToSlide = (idx: number) => {
    const node = slideRefs.current[idx];
    if (!node) return;
    setActiveSlide(idx);
    node.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section
      ref={trackRef}
      aria-label={isAr ? "عرض موني ميكرز الرئيسي" : "Money Makers Showcase Hero"}
      className={
        isReduced
          ? "relative bg-[#050504]"
          : "relative bg-[#050504] lg:min-h-[240dvh]"
      }
    >
      {/* Pure-CSS Responsive Sticky Stage (Zero SSR-to-Client Height Jump) */}
      <div
        className={
          isReduced
            ? "relative min-h-[84dvh] w-full overflow-hidden bg-[#050504]"
            : "relative min-h-[84dvh] w-full overflow-hidden bg-[#050504] lg:sticky lg:top-0 lg:h-[100dvh] lg:min-h-0 lg:overflow-hidden"
        }
      >
        {/* Phase 2: Full Unobstructed 2x2 Showcase Grid Behind Dissolving Hero (Desktop Only) */}
        {!isReduced && (
          <div
            ref={quadLayerRef}
            data-elena-quad-layer=""
            className="absolute inset-0 z-10 hidden flex-col bg-[#050504] lg:flex"
          >
            {/* Explicit spacer clearing 73px fixed AtelierNavbar + Slim Showcase Header Strip */}
            <div className="h-[88px] shrink-0" aria-hidden="true" />
            <div className="flex shrink-0 items-center justify-between gap-4 px-4 pt-2 pb-3 lg:px-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#D8B159] mm-tabular">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#D8B159]"
                  aria-hidden="true"
                />
                <span>
                  <span dir="ltr" className="inline-block">01–04</span>{" "}
                  | {isAr ? "خيارات التمويل" : "Selected Financing Options"}
                </span>
              </p>
              <p className="text-xs font-medium text-[#E6D3A3]">
                {isAr
                  ? "اختار نوع التمويل عشان تعرف تفاصيله والورق المطلوب."
                  : "Select an option to explore its details and requirements."}
              </p>
            </div>

            {/* Unobstructed 2x2 Interactive Portfolio Grid */}
            <div className="relative flex-1 min-h-0 px-4 pb-4 lg:px-6 lg:pb-5">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <div
                  ref={quadGridRef}
                  className="grid h-full w-full grid-cols-2 grid-rows-2 gap-3.5 will-change-transform"
                >
                  {QUADRANTS.map((q) => (
                    <button
                      key={q.caseId}
                      type="button"
                      onClick={() => openCaseModal(q.caseId)}
                      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#2A2518] bg-[#12100C] text-start transition-all duration-300 hover:border-[#D8B159] hover:shadow-[0_14px_40px_rgba(216,177,89,0.22)] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#D8B159]"
                    >
                      <Image
                        src={q.image}
                        alt={q.alt[lang]}
                        fill
                        loading="lazy"
                        sizes="48vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050504]/85 via-[#050504]/12 to-[#050504]/22 transition-opacity duration-300 group-hover:opacity-95" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/85 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span className="absolute top-3.5 start-3.5 rounded-full border border-[#D8B159]/35 bg-[#050504]/70 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.14em] text-[#E6D3A3] backdrop-blur-sm mm-tabular transition-colors group-hover:border-[#D8B159]/75">
                        {q.num}
                      </span>
                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                        <div>
                          <span className="inline-block rounded-full border border-[#D8B159]/45 bg-[#050504]/82 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#D8B159] backdrop-blur-sm">
                            {q.tag[lang]}
                          </span>
                          <p className="mt-1.5 text-xs font-semibold text-[#F7F4EC] mm-tabular">
                            {q.bracket[lang]}
                          </p>
                        </div>
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8B159]/50 bg-[#050504]/82 text-[#F7F4EC] transition-all duration-300 group-hover:border-[#D8B159] group-hover:bg-[#D8B159] group-hover:text-[#050504] group-hover:shadow-[0_0_18px_rgba(216,177,89,0.45)]">
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isAr
                                ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                                : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Minimal 52x52 Circular MM Crest Seated Inside the 4-Corner Gap Once Hero Dissolves */}
                <div
                  ref={crestRef}
                  data-elena-crest=""
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#D8B159]/55 bg-[#050504] shadow-[0_0_0_5px_#050504,0_10px_28px_rgba(0,0,0,0.85)] will-change-transform"
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.14em] text-[#D8B159]">
                    MM
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Phase 1: Full-Bleed Cinema Hero Frame (Shrinks & Dissolves Cleanly to Opacity 0 by p = 0.44) */}
        <div
          ref={heroFrameRef}
          data-elena-hero-frame=""
          className={`relative z-20 flex min-h-[84dvh] w-full flex-col justify-end overflow-hidden bg-[#050504] ${
            isReduced
              ? ""
              : "lg:h-full lg:min-h-0 lg:border lg:border-[#D8B159]/25 lg:shadow-[0_32px_100px_rgba(0,0,0,0.88)] lg:will-change-transform"
          }`}
        >
          {/* THE SINGLE LCP HIGH-PRIORITY IMAGE ON HOME */}
          <Image
            src="/images/mg-capital-sculpture.jpg"
            alt={
              isAr
                ? "أقواس معمارية زجاجية داكنة وشريط من الذهب السائل ثلاثي الأبعاد يمثل حركة التمويل"
                : "3D sculpted liquid champagne gold ribbon and dark obsidian glass arches representing capital in motion"
            }
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />

          {/* Cinematic Vignette for High-Contrast Typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050504]/90 via-[#050504]/25 to-[#050504]/38" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050504]/80 via-[#050504]/18 to-transparent" />

          {/* Editorial Overlay (Fades Out Completely by 18% Scroll Before Frame Shrinks) */}
          <div
            ref={heroTextRef}
            className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-4 pb-8 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:px-10"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
              {/* Left Monumental 3-Line Display H1 */}
              <div className="max-w-3xl space-y-4 sm:space-y-5">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: HERO_EASE }}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#D8B159]/40 bg-[#050504]/75 px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#E6D3A3] backdrop-blur-md sm:whitespace-nowrap sm:px-3.5 sm:text-xs sm:tracking-[0.06em]"
                >
                  <span
                    className="atelier-beacon-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B159]"
                    aria-hidden="true"
                  />
                  <span>
                    {isAr
                      ? "تسهيل إجراءات التمويل البنكي للأفراد والشركات"
                      : "Bank Financing Facilitation | Individuals & Businesses"}
                  </span>
                </motion.p>

                <h1 className="font-display text-[2.25rem] font-bold leading-[1.04] text-[#F7F4EC] sm:text-5xl lg:text-[clamp(3.15rem,5.4vw,4.95rem)]">
                  {isAr ? (
                    <>
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.62, delay: 0.14, ease: HERO_EASE }}
                        className="block"
                      >
                        لكل احتياج
                      </motion.span>
                      {" "}
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.62, delay: 0.22, ease: HERO_EASE }}
                        className="block text-[#D8B159]"
                      >
                        خيارات تمويل
                      </motion.span>
                      {" "}
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.62, delay: 0.3, ease: HERO_EASE }}
                        className="block"
                      >
                        تناسبه.
                      </motion.span>
                    </>
                  ) : (
                    <>
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.62, delay: 0.14, ease: HERO_EASE }}
                        className="block"
                      >
                        Your Needs.
                      </motion.span>
                      {" "}
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.62, delay: 0.22, ease: HERO_EASE }}
                        className="block text-[#D8B159]"
                      >
                        The Right
                      </motion.span>
                      {" "}
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.62, delay: 0.3, ease: HERO_EASE }}
                        className="block"
                      >
                        Financing Options.
                      </motion.span>
                    </>
                  )}
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.38, ease: HERO_EASE }}
                  className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3"
                >
                  <button
                    type="button"
                    tabIndex={heroPassThrough ? -1 : undefined}
                    onClick={() => openCallbackModal()}
                    className="atelier-gold-shimmer inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#F7F4EC] px-5 text-sm font-bold text-[#050504] shadow-[0_12px_36px_rgba(216,177,89,0.28)] transition-all duration-300 hover:scale-[1.025] hover:bg-[#D8B159] hover:shadow-[0_14px_40px_rgba(216,177,89,0.44)] active:scale-[0.98] sm:px-6"
                  >
                    <span
                      className="relative z-10 h-2 w-2 rounded-full bg-[#050504]"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">
                      {isAr ? "ابدأ تجهيز ملفك" : "Start Your Application"}
                    </span>
                  </button>

                  <Link
                    href="/financing-solutions"
                    tabIndex={heroPassThrough ? -1 : undefined}
                    className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-[#D8B159]/45 bg-[#050504]/75 px-5 text-sm font-semibold text-[#F7F4EC] backdrop-blur-md transition-all duration-300 hover:border-[#D8B159] hover:bg-[#241D11] hover:shadow-[0_0_24px_rgba(216,177,89,0.18)]"
                  >
                    <span>
                      {isAr ? "اعرف خيارات التمويل" : "Explore Financing Options"}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 text-[#D8B159] transition-transform duration-300 ${
                        isAr
                          ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                          : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>

                {/* Mobile (< 1024px) 2-Tap Quick-Start Strip into 30s Guided Customer Journey */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.52, delay: 0.44, ease: HERO_EASE }}
                  className="mt-2 rounded-2xl border border-[#D8B159]/35 bg-[#050504]/84 p-3 shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E6D3A3]">
                      <Compass className="h-3.5 w-3.5 shrink-0 text-[#D8B159]" aria-hidden="true" />
                      <span>
                        {isAr ? "بتدور على تمويل ليك ولا لشركتك؟" : "Who are you financing for?"}
                      </span>
                    </span>
                    <span className="shrink-0 text-[10.5px] font-bold text-[#D8B159]">
                      {isAr ? "دليل في 30 ثانية" : "30-Second Guide"}
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openJourneyModal("B2C")}
                      className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D8B159]/45 bg-[#15120B] px-3 text-xs font-bold text-[#F7F4EC] transition-all hover:border-[#D8B159] hover:bg-[#D8B159] hover:text-[#050504] active:scale-[0.97]"
                    >
                      <User className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                      <span>{isAr ? "الأفراد" : "Individuals (B2C)"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openJourneyModal("B2B")}
                      className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D8B159]/45 bg-[#15120B] px-3 text-xs font-bold text-[#F7F4EC] transition-all hover:border-[#D8B159] hover:bg-[#D8B159] hover:text-[#050504] active:scale-[0.97]"
                    >
                      <Building2 className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                      <span>{isAr ? "الشركات" : "Businesses (B2B)"}</span>
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Right-Edge Minimal Micro-Labels (Preserved Exact on Desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: HERO_EASE }}
                className="hidden flex-col items-start gap-2.5 lg:flex lg:items-end"
              >
                <span className="rounded-full border border-[#2A2518] bg-[#0B0A08]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#F7F4EC] backdrop-blur-md">
                  {isAr ? "الأفراد والشركات" : "Individuals & Businesses"}
                </span>
                <span className="rounded-full border border-[#D8B159]/45 bg-[#16130C]/90 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#D8B159] backdrop-blur-md">
                  {isAr ? "تفاصيل خدمة واضحة ومكتوبة" : "Clear, Written Service Terms"}
                </span>
                {!isReduced && (
                  <span className="mt-2 hidden items-center gap-1.5 text-xs font-medium text-[#E6D3A3] lg:inline-flex">
                    <motion.span
                      aria-hidden="true"
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <ArrowDown className="h-3.5 w-3.5 text-[#D8B159]" />
                    </motion.span>
                    <span>
                      {isAr ? "مرر لاستكشاف خيارات التمويل" : "Scroll to explore options"}
                    </span>
                  </span>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile (< 1024px) App-Like Horizontal Snap-Swipe Showcase Carousel (& Reduced-Motion Desktop Grid) */}
      <div
        className={
          isReduced
            ? "mx-auto max-w-[90rem] px-4 py-8 sm:px-6 lg:px-10"
            : "mx-auto max-w-[90rem] px-4 py-7 sm:px-6 lg:hidden"
        }
      >
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#D8B159] mm-tabular">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#D8B159]"
              aria-hidden="true"
            />
            <span>
              <span dir="ltr" className="inline-block">01–04</span>{" "}
              | {isAr ? "خيارات التمويل" : "Selected Financing Options"}
            </span>
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E6D3A3] lg:hidden">
            <span>{isAr ? "اسحب" : "Swipe to explore"}</span>
            <ArrowRight className="h-3 w-3 text-[#D8B159] rtl:rotate-180" aria-hidden="true" />
          </span>
          <p className="hidden text-xs font-medium text-[#E6D3A3] lg:block">
            {isAr
              ? "اختار نوع التمويل عشان تعرف تفاصيله والورق المطلوب."
              : "Select an option to explore its details and requirements."}
          </p>
        </div>
        <p className="mb-3 text-xs font-medium text-[#E6D3A3]/85 lg:hidden">
          {isAr
            ? "اختار نوع التمويل عشان تعرف تفاصيله والورق المطلوب."
            : "Select an option to explore its details and requirements."}
        </p>

        {/* Snap-Swipe Horizontal Carousel on Mobile (< 1024px) */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className={
            isReduced
              ? "flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 atelier-no-scrollbar lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0"
              : "flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 atelier-no-scrollbar"
          }
        >
          {QUADRANTS.map((q, idx) => (
            <button
              key={q.caseId}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => openCaseModal(q.caseId)}
              className={`group relative aspect-[16/11] w-[84vw] max-w-[340px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-2xl border border-[#2A2518] bg-[#12100C] text-start transition-all duration-300 hover:border-[#D8B159] hover:shadow-[0_12px_34px_rgba(216,177,89,0.2)] active:scale-[0.985] ${
                isReduced ? "lg:aspect-[16/10] lg:w-auto lg:max-w-none" : ""
              }`}
            >
              <Image
                src={q.image}
                alt={q.alt[lang]}
                fill
                sizes="(max-width: 1024px) 84vw, 48vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050504]/90 via-[#050504]/18 to-transparent" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="absolute top-3 start-3 rounded-full border border-[#D8B159]/35 bg-[#050504]/75 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.14em] text-[#E6D3A3] backdrop-blur-sm mm-tabular">
                {q.num}
              </span>
              <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full border border-[#D8B159]/45 bg-[#050504]/85 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.1em] text-[#D8B159]">
                    {q.tag[lang]}
                  </span>
                  <p className="mt-1 text-xs font-semibold text-[#F7F4EC] mm-tabular">
                    {q.bracket[lang]}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8B159]/45 bg-[#050504]/85 text-[#F7F4EC] transition-all duration-300 group-hover:border-[#D8B159] group-hover:bg-[#D8B159] group-hover:text-[#050504] group-hover:shadow-[0_0_16px_rgba(216,177,89,0.4)]">
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isAr
                        ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                        : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Live Interactive 01 / 04 Dot Pagination Indicator (< 1024px) */}
        <div className="mt-2 flex items-center justify-between gap-3 lg:hidden">
          <div
            role="tablist"
            aria-label={isAr ? "مؤشر الشرائح" : "Track slides"}
            className="flex items-center gap-1"
          >
            {QUADRANTS.map((q, idx) => {
              const isCurrent = activeSlide === idx;
              return (
                <button
                  key={q.caseId}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${q.num} ${q.tag[lang]}`}
                  onClick={() => scrollToSlide(idx)}
                  className="flex min-h-[36px] min-w-[28px] cursor-pointer items-center justify-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "w-7 bg-[#D8B159]"
                        : "w-2 bg-[#E6D3A3]/30 hover:bg-[#E6D3A3]/55"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span
            dir="ltr"
            className="tabular-nums-clean rounded-full border border-[#D8B159]/35 bg-[#12100C] px-3 py-1 text-[11px] font-bold text-[#D8B159]"
          >
            0{activeSlide + 1} / 0{QUADRANTS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
