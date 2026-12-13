"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Building2, FileCheck2, Lock, Scale, User } from "lucide-react";
import { BUYER_PERSONAS, SPECIALTIES } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

const MANIFESTO_EN =
  "Every financial profile is different. We assess your circumstances, explore relevant bank financing programs, and help you prepare and follow up on your application.".split(
    " "
  );

const MANIFESTO_AR =
  "كل عميل ليه ظروف مالية واحتياجات مختلفة. عشان كده بنبدأ بفهم وضعك المالي، وبندرس برامج التمويل البنكي اللي ممكن تناسبك، وبنساعدك في تجهيز طلبك ومتابعته مع البنك.".split(
    " "
  );

const B2C_PERSONAS = BUYER_PERSONAS.filter((p) => p.segment === "B2C");
const B2B_PERSONAS = BUYER_PERSONAS.filter((p) => p.segment === "B2B");

export function OriginalTravertineSplit() {
  const { lang, openCaseModal, openCallbackModal } = useAtelier();
  const [expanded, setExpanded] = useState<"B2C" | "B2B">("B2C");
  const toggleLockUntilRef = useRef<number>(0);

  const manifestoRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const handleTogglePill = (seg: "B2C" | "B2B") => {
    toggleLockUntilRef.current = Date.now() + 650;
    setExpanded(seg);
  };

  const handlePanelHover = (seg: "B2C" | "B2B") => {
    if (Date.now() < toggleLockUntilRef.current) return;
    setExpanded(seg);
  };

  const words = lang === "ar" ? MANIFESTO_AR : MANIFESTO_EN;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = manifestoRef.current;
      if (!el) return;

      if (prefersReduced) {
        wordRefs.current.forEach((node) => {
          if (node) node.style.opacity = "1";
        });
        return;
      }

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Smoothly sweeps from 0 when top enters 88% vh to 1 when center passes 35% vh
      const start = vh * 0.9;
      const end = vh * 0.25;
      const p = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));

      const total = words.length;
      for (let i = 0; i < total; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const wordStart = (i / total) * 0.82;
        const wordEnd = wordStart + 0.22;
        const local = Math.min(1, Math.max(0, (p - wordStart) / (wordEnd - wordStart)));
        const opacity = 0.2 + local * 0.8;
        span.style.opacity = opacity.toFixed(3);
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
  }, [words.length, lang]);

  const openPersonaChecklist = (specialtyId: string) => {
    const match = SPECIALTIES.find((s) => s.id === specialtyId) ?? SPECIALTIES[0];
    openCaseModal(match);
  };

  return (
    <section className="atelier-travertine-surface relative py-20 text-[#0B0A08] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Scroll-Illuminated Word-by-Word Manifesto */}
        <div ref={manifestoRef} className="max-w-4xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[#544117]">
            {lang === "ar"
              ? "طريقتنا في تسهيل التمويل"
              : "Our Approach to Financing"}
          </p>
          <h2 className="mt-5 text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-[#0B0A08] sm:text-4xl lg:text-[2.65rem]">
            {words.map((word, idx) => {
              const highlightSerif =
                lang === "en"
                  ? word === "relevant" ||
                    word === "bank" ||
                    word === "financing" ||
                    word === "programs,"
                  : word === "برامج" || word === "التمويل" || word === "البنكي";
              return (
                <React.Fragment key={`${lang}-${idx}`}>
                  <span
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    className={`inline-block transition-opacity duration-150 ${
                      highlightSerif
                        ? lang === "en"
                          ? "font-serif italic font-semibold text-[#544117]"
                          : "font-extrabold text-[#544117]"
                        : "text-[#0B0A08]"
                    }`}
                  >
                    {word}
                  </span>{" "}
                </React.Fragment>
              );
            })}
          </h2>
        </div>

        {/* Interactive Expandable Dual-World Curtain (Individuals vs Businesses) */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold tracking-[0.06em] text-[#544117]">
              {lang === "ar"
                ? "اختار أفراد أو شركات عشان تعرف خيارات التمويل حسب احتياجك."
                : "Choose Individuals or Businesses to explore 12 financing profiles."}
            </p>
            <LayoutGroup id={`travertine-segment-${lang}`}>
              <div
                role="group"
                aria-label={lang === "ar" ? "تبديل قطاع الأفراد والشركات" : "Switch between Individuals and Businesses"}
                className="relative z-20 grid w-full grid-cols-2 items-center gap-1 rounded-full border border-[#C9BFA8] bg-[#EAE2D3] p-1 sm:inline-flex sm:w-auto sm:gap-1"
              >
                {(["B2C", "B2B"] as const).map((seg) => {
                  const isSelected = expanded === seg;
                  return (
                    <motion.button
                      key={seg}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      aria-pressed={isSelected}
                      onClick={() => handleTogglePill(seg)}
                      className={`relative min-h-[44px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors sm:min-h-0 sm:px-4 ${
                        isSelected
                          ? "text-[#F5F1E6]"
                          : "text-[#0B0A08] hover:text-[#544117]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="travertine-segment-pill"
                          aria-hidden="true"
                          transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
                          className="pointer-events-none absolute inset-0 rounded-full bg-[#0B0A08] shadow-[0_6px_18px_rgba(11,10,8,0.22)]"
                        />
                      )}
                      <span className="relative z-10">
                        {seg === "B2C"
                          ? lang === "ar"
                            ? "الأفراد (6)"
                            : "Individuals (6)"
                          : lang === "ar"
                            ? "الشركات (6)"
                            : "Businesses (6)"}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          <div className="flex flex-col gap-4 lg:min-h-[580px] lg:flex-row">
            {/* B2C Panel */}
            <div
              data-segment="B2C"
              data-expanded={expanded === "B2C" ? "true" : "false"}
              onMouseEnter={() => handlePanelHover("B2C")}
              onClick={() => setExpanded("B2C")}
              className={`relative min-h-[430px] cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border bg-[#0D0C09] p-6 text-[#F5F1E6] shadow-[0_22px_60px_rgba(6,6,5,0.16)] transition-all duration-700 ease-out sm:p-8 lg:min-h-0 ${
                expanded === "B2C"
                  ? "flex border-[#D8B159]/75 ring-1 ring-[#D8B159]/45 lg:flex-[1.65]"
                  : "hidden border-[#0B0A08]/15 opacity-92 lg:flex lg:flex-[0.78]"
              }`}
            >
              <Image
                src="/images/b2c-personal-loan.jpg"
                alt={
                  lang === "ar"
                    ? "مكتب استشارات تمويل الأفراد في القاهرة"
                    : "Individual financing advisory consultation desk in Cairo"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060605]/95 via-[#060605]/65 to-[#060605]/38"
              />

              {/* Top Header + Vignette Photo */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8B159] px-3 py-1 text-[11px] font-bold text-[#060605]">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "ar" ? "الأفراد (6)" : "Individuals (6)"}</span>
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-[#F5F1E6] sm:text-3xl">
                    {lang === "ar"
                      ? "خيارات تمويل تناسب ظروف مالية مختلفة"
                      : "Financing Options for Different Financial Profiles"}
                  </h3>
                </div>

                {/* Inset architectural vignette */}
                <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#D8B159]/45 sm:block">
                  <Image
                    src="/images/mg-mortgage-blueprint.jpg"
                    alt={
                      lang === "ar"
                        ? "مخططات التمويل العقاري وتشطيب الوحدات"
                        : "Architectural residential mortgage blueprint"
                    }
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* 6 B2C Persona Interactive Chips */}
              <div className="relative z-10 mt-6">
                <p className="text-xs font-semibold tracking-[0.04em] text-[#E6D3A3]">
                  {lang === "ar"
                    ? "اختار الحالة الأقرب ليك عشان تعرف متطلبات التقديم."
                    : "Select your profile to explore the relevant requirements."}
                </p>
                <div
                  className={`mt-3 grid gap-2 ${
                    expanded === "B2C" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {B2C_PERSONAS.map((persona) => (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openPersonaChecklist(persona.specialtyId);
                      }}
                      className="group flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#F5F1E6]/16 bg-[#060605]/72 px-3.5 py-3 text-start text-xs font-medium leading-snug text-[#F5F1E6] backdrop-blur-md transition-all duration-250 hover:border-[#D8B159] hover:bg-[#16130C]/92 hover:shadow-[0_8px_24px_rgba(216,177,89,0.16)] active:scale-[0.985] lg:min-h-0 lg:py-2.5"
                    >
                      <span className="transition-colors group-hover:text-[#FFFBF0]">
                        {persona.title[lang]}
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 text-[#D8B159] transition-transform duration-300 ${
                          lang === "ar"
                            ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                            : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* B2B Panel */}
            <div
              data-segment="B2B"
              data-expanded={expanded === "B2B" ? "true" : "false"}
              onMouseEnter={() => handlePanelHover("B2B")}
              onClick={() => setExpanded("B2B")}
              className={`relative min-h-[430px] cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border bg-[#14110B] p-6 text-[#F5F1E6] shadow-[0_22px_60px_rgba(6,6,5,0.16)] transition-all duration-700 ease-out sm:p-8 lg:min-h-0 ${
                expanded === "B2B"
                  ? "flex border-[#D8B159]/75 ring-1 ring-[#D8B159]/45 lg:flex-[1.65]"
                  : "hidden border-[#0B0A08]/15 opacity-92 lg:flex lg:flex-[0.78]"
              }`}
            >
              <Image
                src="/images/b2b-machinery-factory.jpg"
                alt={
                  lang === "ar"
                    ? "تمويل المصانع والشركات ورأس المال العامل في مصر"
                    : "Egyptian industrial machinery and business expansion facility"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090806]/96 via-[#16130C]/70 to-[#060605]/42"
              />

              {/* Top Header + Vignette Photo */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B159]/55 bg-[#060605]/75 px-3 py-1 text-[11px] font-bold text-[#E6D3A3]">
                    <Building2 className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                    <span>{lang === "ar" ? "الشركات (6)" : "Businesses (6)"}</span>
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-[#F5F1E6] sm:text-3xl">
                    {lang === "ar"
                      ? "تمويل التشغيل والمعدات والتوسعات"
                      : "Financing for Operations, Equipment and Growth"}
                  </h3>
                </div>

                {/* Inset architectural courtyard vignette */}
                <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#D8B159]/45 sm:block">
                  <Image
                    src="/images/atelier-travertine-courtyard.jpg"
                    alt={
                      lang === "ar"
                        ? "فناء معماري من الترافرتين يرمز لاستقرار المؤسسات"
                        : "Sunlit Cairo travertine architectural colonnade"
                    }
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* 6 B2B Persona Interactive Chips */}
              <div className="relative z-10 mt-6">
                <p className="text-xs font-semibold tracking-[0.04em] text-[#E6D3A3]">
                  {lang === "ar"
                    ? "اختار احتياج شركتك عشان تعرف متطلبات التقديم."
                    : "Select your business need to explore the relevant requirements."}
                </p>
                <div
                  className={`mt-3 grid gap-2 ${
                    expanded === "B2B" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {B2B_PERSONAS.map((persona) => (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openPersonaChecklist(persona.specialtyId);
                      }}
                      className="group flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#F5F1E6]/18 bg-[#060605]/72 px-3.5 py-3 text-start text-xs font-medium leading-snug text-[#F5F1E6] backdrop-blur-md transition-all duration-250 hover:border-[#D8B159] hover:bg-[#0D0C09]/92 hover:shadow-[0_8px_24px_rgba(216,177,89,0.16)] active:scale-[0.985] lg:min-h-0 lg:py-2.5"
                    >
                      <span className="transition-colors group-hover:text-[#FFFBF0]">
                        {persona.title[lang]}
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 text-[#D8B159] transition-transform duration-300 ${
                          lang === "ar"
                            ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                            : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Sunlit Architectural Courtyard Strip + 3 Service Standards */}
        <div className="mt-14 overflow-hidden rounded-[28px] border border-[#544117]/22 bg-[#EAE2D3] shadow-[0_18px_50px_rgba(6,6,5,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[340px]">
              <Image
                src="/images/atelier-travertine-courtyard.jpg"
                alt={
                  lang === "ar"
                    ? "رواق معماري من حجر الترافرتين الدافئ وحوض ماء أوبسيديان داكن في القاهرة"
                    : "Sunlit warm Cairo travertine colonnade framing a deep obsidian reflecting pool"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#544117]">
                  {lang === "ar" ? "معايير خدماتنا" : "Our Service Standards"}
                </p>
                <h3 className="mt-2.5 text-2xl font-bold text-[#0B0A08] sm:text-3xl">
                  {lang === "ar"
                    ? "دورنا مش مجرد تجهيز ورق. إحنا بنساعدك تفهم كل خطوة."
                    : "More Than Paperwork. Guidance at Every Step."}
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#544117]/18 bg-[#F4EFE6] p-4">
                  <FileCheck2 className="h-5 w-5 text-[#544117]" aria-hidden="true" />
                  <p className="mt-2.5 text-xs font-bold text-[#0B0A08]">
                    {lang === "ar"
                      ? "تفاصيل خدمة واضحة ومكتوبة"
                      : "Clear, Written Service Terms"}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#403314]">
                    {lang === "ar"
                      ? "بنوضحلك من البداية تفاصيل خدمتنا وأتعابها، بشكل منفصل عن مصاريف البنك."
                      : "We explain our service terms and fees upfront, separately from bank charges."}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#544117]/18 bg-[#F4EFE6] p-4">
                  <Lock className="h-5 w-5 text-[#544117]" aria-hidden="true" />
                  <p className="mt-2.5 text-xs font-bold text-[#0B0A08]">
                    {lang === "ar"
                      ? "خصوصية بياناتك أولوية"
                      : "Your Sensitive Data Stays Private"}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#403314]">
                    {lang === "ar"
                      ? "مش مطلوب منك تدخل رقمك القومي أو رقم حسابك البنكي في نماذج الموقع."
                      : "Do not enter your national ID or bank account number in website forms."}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#544117]/18 bg-[#F4EFE6] p-4">
                  <Scale className="h-5 w-5 text-[#544117]" aria-hidden="true" />
                  <p className="mt-2.5 text-xs font-bold text-[#0B0A08]">
                    {lang === "ar"
                      ? "رؤية أوسع لخيارات التمويل البنكي"
                      : "A Broader View of Bank Financing"}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#403314]">
                    {lang === "ar"
                      ? "بنساعدك تقارن بين برامج التمويل وتفهم شروطها قبل ما تبدأ التقديم."
                      : "We help you compare relevant financing programs and understand their requirements before applying."}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => openCallbackModal()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B0A08] px-6 py-3 text-xs font-bold text-[#F5F1E6] transition-colors hover:bg-[#544117]"
                >
                  <span>
                    {lang === "ar"
                      ? "اعرف شروط التقديم وتفاصيل الخدمة"
                      : "Discuss Eligibility and Service Terms"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
