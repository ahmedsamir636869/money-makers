"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { SPECIALTIES, type FinancingSpecialty, type Lang, type Segment } from "@/data/atelierData";

/**
 * Comprehensive alias map resolving every track/case/profile ID from:
 * - 3008 (design-7-figma-elena-motion)
 * - 3009 (design-8-figma-flux-creative)
 * - 3010 (design-9-original-creative)
 * to the canonical FinancingSpecialty ID in SPECIALTIES.
 */
const SPECIALTY_ID_ALIASES: Record<string, string> = {
  // Canonical 3010 SPECIALTIES IDs
  "auto-financing": "auto-financing",
  "home-mortgage": "home-mortgage",
  "corporate-sme-expansion": "corporate-sme-expansion",
  "commercial-fleet": "commercial-fleet",
  "medical-industrial-capex": "medical-industrial-capex",
  "trade-working-capital": "trade-working-capital",
  "personal-buyout-self-employed": "personal-buyout-self-employed",
  "industrial-machinery-restructuring": "industrial-machinery-restructuring",

  // 3008 (Elena Motion) IDs & 7-Profile Checklist IDs
  "car-loan": "auto-financing",
  "company-growth": "corporate-sme-expansion",
  "factory-machinery": "industrial-machinery-restructuring",
  "personal-loan": "personal-buyout-self-employed",
  "personal-buyout": "personal-buyout-self-employed",
  "debt-restructuring": "industrial-machinery-restructuring",
  "education": "personal-buyout-self-employed",
  "education-lifestyle": "personal-buyout-self-employed",
  "salaried": "personal-buyout-self-employed",
  "self-employed": "personal-buyout-self-employed",
  "credit-card": "personal-buyout-self-employed",
  "existing-borrower": "personal-buyout-self-employed",
  "property-owner": "home-mortgage",
  "sme-growth": "corporate-sme-expansion",
  "corporate-restructuring": "industrial-machinery-restructuring",

  // 3009 (Flux Creative) IDs
  "auto": "auto-financing",
  "car-loans": "auto-financing",
  "mortgage": "home-mortgage",
  "growth": "corporate-sme-expansion",
  "sme-expansion": "corporate-sme-expansion",
  "trade": "trade-working-capital",
  "trade-logistics": "commercial-fleet",
  "personal": "personal-buyout-self-employed",
  "personal-loans": "personal-buyout-self-employed",
  "medical": "medical-industrial-capex",
  "medical-equipment": "medical-industrial-capex",
  "restructuring": "industrial-machinery-restructuring",
  "fleet": "commercial-fleet",
  "working-capital": "trade-working-capital",
  "credit-audit": "corporate-sme-expansion",
  "credit-file-audit": "corporate-sme-expansion",
};

export function resolveSpecialty(specialtyOrId: FinancingSpecialty | string): FinancingSpecialty {
  if (typeof specialtyOrId !== "string") {
    return specialtyOrId;
  }
  const normalized = specialtyOrId.trim().toLowerCase();
  const canonicalId = SPECIALTY_ID_ALIASES[normalized] ?? normalized;
  return (
    SPECIALTIES.find(
      (item) =>
        item.id === canonicalId ||
        item.title.en.toLowerCase() === normalized ||
        item.title.ar.toLowerCase() === normalized
    ) ?? SPECIALTIES[0]
  );
}

export interface CallbackPrefill {
  segment?: Segment;
  trackId?: string;
  targetAmount?: number;
  egpBracket?: string;
  fromJourney?: boolean;
}

interface AtelierContextValue {
  lang: Lang;
  isRtl: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  activeCase: FinancingSpecialty | null;
  openCaseModal: (specialtyOrId: FinancingSpecialty | string) => void;
  openCaseById: (id: string) => void;
  closeCaseModal: () => void;
  callbackOpen: boolean;
  callbackPreselect: string | null;
  callbackPresetTrack: string | null;
  callbackPrefill: CallbackPrefill | null;
  openCallbackModal: (trackOrPrefill?: string | CallbackPrefill) => void;
  closeCallbackModal: () => void;
  journeyOpen: boolean;
  journeySegment: Segment | null;
  openJourneyModal: (initialSegment?: Segment) => void;
  closeJourneyModal: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  isAnyModalOpen: boolean;
  announce: (message: string) => void;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

export function AtelierProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [activeCase, setActiveCase] = useState<FinancingSpecialty | null>(null);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackPreselect, setCallbackPreselect] = useState<string | null>(null);
  const [callbackPrefill, setCallbackPrefill] = useState<CallbackPrefill | null>(null);
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [journeySegment, setJourneySegment] = useState<Segment | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("mm-atelier-lang");
      if (saved === "ar" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem("mm-atelier-lang", lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current !== null) {
        window.clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const openCaseModal = useCallback((specialtyOrId: FinancingSpecialty | string) => {
    setCallbackOpen(false);
    setJourneyOpen(false);
    setMobileMenuOpen(false);
    setActiveCase(resolveSpecialty(specialtyOrId));
  }, []);

  const openCaseById = useCallback((id: string) => {
    setCallbackOpen(false);
    setJourneyOpen(false);
    setMobileMenuOpen(false);
    setActiveCase(resolveSpecialty(id));
  }, []);

  const closeCaseModal = useCallback(() => {
    setActiveCase(null);
  }, []);

  const openCallbackModal = useCallback((trackOrPrefill?: string | CallbackPrefill) => {
    setActiveCase(null);
    setJourneyOpen(false);
    setMobileMenuOpen(false);

    if (typeof trackOrPrefill === "string") {
      const matched = resolveSpecialty(trackOrPrefill);
      setCallbackPreselect(trackOrPrefill);
      setCallbackPrefill({
        segment: matched.segment,
        trackId: matched.id,
        fromJourney: false,
      });
    } else if (trackOrPrefill && typeof trackOrPrefill === "object") {
      const matched = trackOrPrefill.trackId
        ? resolveSpecialty(trackOrPrefill.trackId)
        : null;
      setCallbackPreselect(matched ? matched.id : null);
      setCallbackPrefill({
        segment: trackOrPrefill.segment ?? matched?.segment,
        trackId: matched?.id ?? trackOrPrefill.trackId,
        targetAmount: trackOrPrefill.targetAmount,
        egpBracket: trackOrPrefill.egpBracket,
        fromJourney: Boolean(trackOrPrefill.fromJourney),
      });
    } else {
      setCallbackPreselect(null);
      setCallbackPrefill(null);
    }

    setCallbackOpen(true);
  }, []);

  const closeCallbackModal = useCallback(() => {
    setCallbackOpen(false);
  }, []);

  const openJourneyModal = useCallback((initialSegment?: Segment) => {
    setActiveCase(null);
    setCallbackOpen(false);
    setMobileMenuOpen(false);
    setJourneySegment(initialSegment ?? null);
    setJourneyOpen(true);
  }, []);

  const closeJourneyModal = useCallback(() => {
    setJourneyOpen(false);
  }, []);

  const announce = useCallback((message: string) => {
    setAnnouncement("");
    if (announceTimerRef.current !== null) {
      window.clearTimeout(announceTimerRef.current);
    }
    announceTimerRef.current = window.setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  }, []);

  const isAnyModalOpen = Boolean(activeCase) || callbackOpen || journeyOpen;

  return (
    <AtelierContext.Provider
      value={{
        lang,
        isRtl: lang === "ar",
        setLang,
        toggleLang,
        activeCase,
        openCaseModal,
        openCaseById,
        closeCaseModal,
        callbackOpen,
        callbackPreselect,
        callbackPresetTrack: callbackPreselect,
        callbackPrefill,
        openCallbackModal,
        closeCallbackModal,
        journeyOpen,
        journeySegment,
        openJourneyModal,
        closeJourneyModal,
        mobileMenuOpen,
        setMobileMenuOpen,
        isAnyModalOpen,
        announce,
      }}
    >
      {children}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error("useAtelier must be used inside AtelierProvider");
  }
  return ctx;
}
