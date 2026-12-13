"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ClipboardCheck, Compass, Layers } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";

const DOCK_SPRING = { type: "spring" as const, stiffness: 380, damping: 32 };

export function MobileConciergeDock() {
  const pathname = usePathname();
  const {
    lang,
    isRtl,
    isAnyModalOpen,
    mobileMenuOpen,
    openJourneyModal,
    openCallbackModal,
  } = useAtelier();
  const isAr = lang === "ar";

  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const hideDock = isAnyModalOpen || mobileMenuOpen;

  return (
    <>
      {/* Top 2px Champagne-Gold Scroll-Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-[#F5F1E6]/8"
      >
        <div
          ref={progressBarRef}
          className={`h-full w-full bg-gradient-to-r from-[#A87C22] via-[#E6D3A3] to-[#D8B159] will-change-transform ${
            isRtl ? "origin-right" : "origin-left"
          }`}
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Spring-Interactive Persistent Mobile Thumb-Zone Concierge Dock (< 1024px) */}
      <AnimatePresence>
        {!hideDock && (
          <motion.nav
            key="mobile-concierge-dock"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={DOCK_SPRING}
            aria-label={isAr ? "شريط الوصول السريع" : "Mobile quick concierge dock"}
            className="fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden"
          >
            <div className="relative mx-auto grid max-w-md grid-cols-4 items-center gap-1 overflow-hidden rounded-[24px] border border-[#D8B159]/38 bg-[#0A0907]/94 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(216,177,89,0.1)] backdrop-blur-2xl">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B159]/65 to-transparent"
              />

              {/* 1. Financing Options */}
              <motion.div whileTap={{ scale: 0.93 }} className="w-full">
                <Link
                  href="/financing-solutions"
                  className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-[18px] px-1 py-1.5 text-center text-[9.5px] font-semibold leading-[1.15] transition-colors ${
                    pathname === "/financing-solutions"
                      ? "bg-[#D8B159]/16 text-[#D8B159]"
                      : "text-[#E6D3A3]/85 hover:bg-[#F5F1E6]/6 hover:text-[#F5F1E6]"
                  }`}
                >
                  <Layers className="h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                  <span>{isAr ? "خيارات التمويل" : "Financing Options"}</span>
                </Link>
              </motion.div>

              {/* 2. 30s Guide (Highlighted with breathing gold beacon dot) */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.93 }}
                onClick={() => openJourneyModal()}
                className="relative flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[18px] bg-[#16130C]/90 px-1 py-1.5 text-center text-[9.5px] font-bold leading-[1.15] text-[#F5F1E6] ring-1 ring-[#D8B159]/35 transition-colors hover:bg-[#1E180F]"
              >
                <span
                  aria-hidden="true"
                  className="atelier-beacon-pulse absolute top-1.5 end-2 h-1.5 w-1.5 rounded-full bg-[#D8B159] shadow-[0_0_8px_#D8B159]"
                />
                <Compass className="h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                <span>{isAr ? "دليل 30 ثانية" : "30s Guide"}</span>
              </motion.button>

              {/* 3. Checklist */}
              <motion.div whileTap={{ scale: 0.93 }} className="w-full">
                <Link
                  href="/how-it-works#checklist"
                  className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-[18px] px-1 py-1.5 text-center text-[9.5px] font-semibold leading-[1.15] transition-colors ${
                    pathname === "/how-it-works"
                      ? "bg-[#D8B159]/16 text-[#D8B159]"
                      : "text-[#E6D3A3]/85 hover:bg-[#F5F1E6]/6 hover:text-[#F5F1E6]"
                  }`}
                >
                  <ClipboardCheck className="h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                  <span>{isAr ? "الورق المطلوب" : "Checklist"}</span>
                </Link>
              </motion.div>

              {/* 4. Start Application (Shimmering Champagne Gold Pill) */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.93 }}
                onClick={() => openCallbackModal()}
                className="atelier-gold-shimmer flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[18px] bg-gradient-to-r from-[#CFA349] via-[#E6D3A3] to-[#D8B159] px-1.5 py-1.5 text-center text-[9.5px] font-extrabold leading-[1.15] text-[#060605] shadow-[0_6px_20px_rgba(216,177,89,0.32)] transition-shadow hover:shadow-[0_8px_24px_rgba(216,177,89,0.45)]"
              >
                <ArrowUpRight
                  className={`relative z-10 h-4 w-4 shrink-0 ${isAr ? "-scale-x-100" : ""}`}
                  aria-hidden="true"
                />
                <span className="relative z-10">
                  {isAr ? "ابدأ ملفك" : "Start Application"}
                </span>
              </motion.button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
