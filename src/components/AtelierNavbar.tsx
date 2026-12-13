"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Compass, Globe, Mail } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useAtelier } from "@/context/AtelierContext";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TAB_SPRING = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.7 };

const NAV_LINKS = [
  {
    href: "/",
    en: "Home",
    ar: "الرئيسية",
    subEn: "Bank financing options & interactive guide",
    subAr: "خيارات التمويل البنكي والدليل التفاعلي",
  },
  {
    href: "/financing-solutions",
    en: "Solutions",
    ar: "حلول التمويل",
    subEn: "Financing options for individuals & businesses",
    subAr: "خيارات التمويل للأفراد والشركات",
  },
  {
    href: "/services",
    en: "Services",
    ar: "خدماتنا",
    subEn: "Our advisory scope & clear service terms",
    subAr: "خدماتنا وتفاصيل الخدمة الواضحة والمكتوبة",
  },
  {
    href: "/how-it-works",
    en: "How It Works",
    ar: "خطوات التعامل",
    subEn: "4-stage journey, document checklists & FAQs",
    subAr: "رحلة التمويل في 4 مراحل والورق المطلوب",
  },
  {
    href: "/about",
    en: "About Us",
    ar: "عن الشركة",
    subEn: "Our approach, standards & Cairo team",
    subAr: "طريقتنا في تسهيل التمويل وفريق العمل",
  },
  {
    href: "/contact",
    en: "Contact Us",
    ar: "تواصل معانا",
    subEn: "Official contact channels & consultation request",
    subAr: "طرق التواصل الرسمية وحجز الاستشارة",
  },
];

export function AtelierNavbar() {
  const pathname = usePathname();
  const {
    lang,
    toggleLang,
    openCallbackModal,
    openJourneyModal,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useAtelier();
  const isAr = lang === "ar";

  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [globeHovered, setGlobeHovered] = useState(false);
  const [globeClicks, setGlobeClicks] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHoveredHref(null);
  }, [pathname, setMobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMediaChange);
    };
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const highlightedHref = hoveredHref ?? pathname;

  const handleLanguageToggle = () => {
    setGlobeClicks((prev) => prev + 1);
    toggleLang();
  };

  return (
    <>
      {/* Animated Dimmed Backdrop When Mobile Menu Sheet Is Open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-backdrop"
            aria-hidden="true"
            data-lenis-prevent=""
            data-lenis-prevent-wheel=""
            data-lenis-prevent-touch=""
            onClick={() => setMobileMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#060605]/80 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: LUXURY_EASE }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <div
          className={`relative mx-auto flex items-center justify-between gap-2 rounded-full border px-3 py-2 transition-[max-width,background-color,border-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 sm:py-2.5 ${
            scrolled
              ? "max-w-[1220px] border-[#D8B159]/42 bg-[#060605]/92 shadow-[0_20px_56px_rgba(0,0,0,0.78),0_0_28px_rgba(216,177,89,0.12)] backdrop-blur-2xl"
              : "max-w-[1380px] border-[#F5F1E6]/12 bg-[#0D0C09]/68 shadow-[0_12px_36px_rgba(0,0,0,0.42)] backdrop-blur-md"
          }`}
        >
          {/* Clipped 1px Specular Champagne-Gold Rim Light Beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            <span
              className={`atelier-specular-beam absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/70 to-transparent transition-opacity duration-500 ${
                scrolled ? "opacity-100" : "opacity-35"
              }`}
            />
          </div>

          {/* Brand Lockup */}
          <Link
            href="/"
            className="group relative z-10 flex shrink-0 items-center gap-2 rounded-full pe-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B159] sm:gap-2.5 sm:pe-2"
          >
            <span className="atelier-brand-shine inline-flex rounded-[10px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
              <BrandMark className="h-8 w-8 sm:h-9 sm:w-9" decorative />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-atelier-sans text-xs font-bold leading-tight tracking-[0.14em] text-[#F5F1E6] transition-colors group-hover:text-[#FFFBF0] sm:text-sm sm:tracking-[0.16em]">
                MONEY MAKERS
              </span>
              <span className="mt-0.5 whitespace-nowrap text-[9px] font-medium leading-[1.35] tracking-[0.02em] text-[#D8B159] sm:text-[10px] sm:tracking-[0.04em]">
                {isAr ? "التمويل البنكي بشكل أوضح." : "Bank Financing, Made Clearer."}
              </span>
            </div>
          </Link>

          {/* Center 6-Page Desktop Navigation With Spring-Gliding Liquid-Gold Pill & Micro-Bar */}
          <LayoutGroup id={`atelier-desktop-nav-${lang}`}>
            <nav
              aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
              onMouseLeave={() => setHoveredHref(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHoveredHref(null);
                }
              }}
              className="relative z-10 hidden items-center gap-0.5 lg:flex xl:gap-1"
            >
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                const isHighlighted = highlightedHref === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    className={`relative whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 xl:px-3.5 ${
                      active
                        ? "text-[#E6D3A3]"
                        : isHighlighted
                          ? "text-[#F5F1E6]"
                          : "text-[#F5F1E6]/75 hover:text-[#F5F1E6]"
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="atelier-nav-pill"
                        aria-hidden="true"
                        transition={TAB_SPRING}
                        className="pointer-events-none absolute inset-0 rounded-full border border-[#D8B159]/35 bg-gradient-to-b from-[#D8B159]/22 to-[#D8B159]/8 shadow-[inset_0_1px_0_rgba(230,211,163,0.35),0_0_20px_rgba(216,177,89,0.14)]"
                      />
                    )}

                    {isHighlighted && (
                      <motion.span
                        layoutId="atelier-nav-underline"
                        aria-hidden="true"
                        transition={TAB_SPRING}
                        className="pointer-events-none absolute inset-x-3.5 bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D8B159] to-transparent shadow-[0_0_10px_rgba(216,177,89,0.75)]"
                      />
                    )}

                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {active && (
                        <span
                          aria-hidden="true"
                          className="atelier-beacon-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B159]"
                        />
                      )}
                      <span>{item[lang]}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Right Luxury Controls */}
          <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Desktop 30s Guide Concierge Pill (>= 1280px Only) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openJourneyModal()}
              className="hidden min-h-[38px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D8B159]/32 bg-[#15130E]/88 px-3 py-1.5 text-[11px] font-semibold text-[#E6D3A3] shadow-[inset_0_1px_0_rgba(230,211,163,0.14)] transition-colors hover:border-[#D8B159]/85 hover:bg-[#1E180F] hover:text-[#F5F1E6] xl:inline-flex"
            >
              <span
                aria-hidden="true"
                className="atelier-beacon-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B159]"
              />
              <span>{isAr ? "دليل 30 ثانية" : "30s Guide"}</span>
            </motion.button>

            {/* Language Toggle With 180deg Globe Spin */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setGlobeHovered(true)}
              onMouseLeave={() => setGlobeHovered(false)}
              onClick={handleLanguageToggle}
              aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D8B159]/35 bg-[#15130E]/90 px-3 py-1.5 text-xs font-semibold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6] hover:shadow-[0_0_16px_rgba(216,177,89,0.18)] sm:px-3.5 sm:py-2"
            >
              <motion.span
                aria-hidden="true"
                animate={{ rotate: globeClicks * 180 + (globeHovered ? 180 : 0) }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="inline-flex items-center justify-center"
              >
                <Globe className="h-3.5 w-3.5 text-[#D8B159]" />
              </motion.span>
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </motion.button>

            {/* Shimmering Gold Start Application CTA With Kinetic Dual-Arrow Swap */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openCallbackModal()}
              className="atelier-gold-shimmer group hidden min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-4 py-2 text-xs font-bold tracking-[0.04em] text-[#060605] shadow-[0_8px_24px_rgba(216,177,89,0.28),inset_0_1px_0_rgba(255,250,235,0.65)] transition-shadow hover:shadow-[0_10px_30px_rgba(216,177,89,0.44),inset_0_1px_0_rgba(255,250,235,0.85)] sm:inline-flex"
            >
              <span className="relative z-10">{isAr ? "ابدأ ملفك" : "Start Application"}</span>
              <span
                aria-hidden="true"
                className="relative z-10 inline-flex h-3.5 w-3.5 overflow-hidden"
              >
                <span
                  className={`inline-flex h-3.5 w-3.5 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isAr
                      ? "group-hover:-translate-x-4 group-hover:-translate-y-4"
                      : "group-hover:translate-x-4 group-hover:-translate-y-4"
                  }`}
                >
                  <ArrowUpRight className={`h-3.5 w-3.5 ${isAr ? "-scale-x-100" : ""}`} />
                </span>
                <span
                  className={`absolute inset-0 inline-flex h-3.5 w-3.5 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 ${
                    isAr ? "translate-x-4 translate-y-4" : "-translate-x-4 translate-y-4"
                  }`}
                >
                  <ArrowUpRight className={`h-3.5 w-3.5 ${isAr ? "-scale-x-100" : ""}`} />
                </span>
              </span>
            </motion.button>

            {/* Morphing 3-Bar Hamburger -> Crisp X Button (< 1024px) */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={isAr ? "فتح القائمة" : "Toggle navigation menu"}
              className="inline-flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[4px] rounded-full border border-[#F5F1E6]/18 bg-[#15130E] text-[#F5F1E6] transition-colors hover:border-[#D8B159]/65 lg:hidden"
            >
              <motion.span
                aria-hidden="true"
                animate={mobileMenuOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="block h-[1.5px] w-4 origin-center rounded-full bg-[#F5F1E6]"
              />
              <motion.span
                aria-hidden="true"
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16 }}
                className="block h-[1.5px] w-4 origin-center rounded-full bg-[#D8B159]"
              />
              <motion.span
                aria-hidden="true"
                animate={mobileMenuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="block h-[1.5px] w-4 origin-center rounded-full bg-[#F5F1E6]"
              />
            </motion.button>
          </div>
        </div>

        {/* Animated Full-Craft Mobile Menu Sheet (< 1024px) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-menu-sheet"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              data-lenis-prevent=""
              data-lenis-prevent-wheel=""
              data-lenis-prevent-touch=""
              className="relative mx-auto mt-2.5 max-h-[calc(100dvh-5.5rem)] max-w-[1380px] atelier-modal-scroll rounded-[28px] border border-[#D8B159]/40 bg-[#0D0C09]/98 p-4 shadow-[0_28px_80px_rgba(0,0,0,0.92)] backdrop-blur-2xl lg:hidden"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/70 to-transparent"
              />

              {/* Prominent 30-Second Guided Journey Card */}
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.03, ease: LUXURY_EASE }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  openJourneyModal();
                }}
                className="mb-3 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#D8B159]/50 bg-gradient-to-br from-[#1E180D] via-[#15120B] to-[#0D0C09] p-4 text-start transition-colors hover:border-[#D8B159]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8B159] text-[#060605]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#D8B159]">
                      {isAr ? "دليل في 30 ثانية" : "30-Second Guide"}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#F5F1E6]">
                      {isAr ? "ابدأ وحدد احتياجك للتمويل" : "Start Your Financing Guide"}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#E6D3A3]/78">
                      {isAr
                        ? "حدد نوع التمويل اللي محتاجه واطلب مكالمة من فريقنا."
                        : "Choose your profile and financing goal, then request a call."}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#D8B159] rtl:rotate-180"
                  aria-hidden="true"
                />
              </motion.button>

              {/* 6 Routes With Choreographed Staggered Reveal */}
              <nav
                aria-label={isAr ? "القائمة المتنقلة" : "Mobile navigation"}
                className="flex flex-col gap-1"
              >
                {NAV_LINKS.map((item, idx) => {
                  const active = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.06 + idx * 0.045,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`group flex min-h-[54px] items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 transition-colors ${
                          active
                            ? "border border-[#D8B159]/42 bg-[#D8B159]/14 text-[#F5F1E6]"
                            : "text-[#F5F1E6]/90 hover:bg-[#F5F1E6]/6"
                        }`}
                      >
                        <div className="min-w-0">
                          <span
                            className={`flex items-center gap-2 text-sm font-bold ${
                              active ? "text-[#D8B159]" : "text-[#F5F1E6]"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="atelier-beacon-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B159]"
                              />
                            )}
                            <span>{item[lang]}</span>
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-[#E6D3A3]/68">
                            {isAr ? item.subAr : item.subEn}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 text-[#D8B159] transition-transform duration-200 ${
                            isAr
                              ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                              : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Primary CTA + Direct Cairo Email */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: 0.06 + NAV_LINKS.length * 0.045,
                  ease: LUXURY_EASE,
                }}
                className="mt-4 space-y-2.5 border-t border-[#F5F1E6]/10 pt-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openCallbackModal();
                  }}
                  className="atelier-gold-shimmer flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-5 py-3 text-sm font-extrabold text-[#060605] transition-shadow hover:shadow-[0_10px_28px_rgba(216,177,89,0.38)]"
                >
                  <span className="relative z-10">
                    {isAr ? "ابدأ تجهيز ملفك" : "Start Your Application"}
                  </span>
                  <ArrowUpRight
                    className={`relative z-10 h-4 w-4 ${isAr ? "-scale-x-100" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="mailto:info@moneymakerseg.com"
                  dir="ltr"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#F5F1E6]/14 bg-[#15130E] px-4 py-2 text-xs font-semibold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                  <span>info@moneymakerseg.com</span>
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
