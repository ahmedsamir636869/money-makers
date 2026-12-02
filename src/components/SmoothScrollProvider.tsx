"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useAtelier } from "@/context/AtelierContext";

interface SmoothScrollApi {
  pause: () => void;
  resume: () => void;
  scrollTo: (target: string | number | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollApi>({
  pause: () => {},
  resume: () => {},
  scrollTo: () => {},
});

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number>(0);
  const pathname = usePathname();
  const { isAnyModalOpen, mobileMenuOpen } = useAtelier();
  const isScrollLocked = isAnyModalOpen || mobileMenuOpen;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.15,
      smoothWheel: true,
      prevent: (node) =>
        Boolean(
          node?.closest?.(
            '[role="dialog"], [data-lenis-prevent], [data-lenis-prevent-wheel], [data-lenis-prevent-touch], .atelier-modal-scroll'
          )
        ),
    });

    lenisRef.current = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      rafIdRef.current = window.requestAnimationFrame(raf);
    };
    rafIdRef.current = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafIdRef.current);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (isScrollLocked) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isScrollLocked]);

  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (hash && hash.length > 1) {
      const targetId = decodeURIComponent(hash.slice(1));
      window.setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;
        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -96 });
        } else {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
      return;
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -80 });
      return;
    }
    if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "auto" });
    } else if (typeof target === "number") {
      window.scrollTo(0, target);
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ pause, resume, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
