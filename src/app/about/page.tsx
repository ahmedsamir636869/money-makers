"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { CORE_PILLARS } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

const ETHICS_POINTS = [
  {
    title: { en: "Never Guarantee Approval", ar: "لا وعود بموافقة مضمونة" },
    body: {
      en: "Final underwriting decisions belong strictly to licensed Egyptian lending banks. Our promise is preparation quality, not false assurances.",
      ar: "القرار الائتماني النهائي يخص البنوك المصرية المرخصة وحدها. وعدنا هو جودة الملف والمتابعة وليس الوعود المضللة.",
    },
  },
  {
    title: { en: "Written Upfront Fee Scope", ar: "نطاق أتعاب مكتوب مسبقاً" },
    body: {
      en: "Before file assembly begins, every client receives clear written success-based terms separated from bank interest and charges.",
      ar: "قبل البدء في تجهيز الملف، يحصل العميل على شروط أتعاب تيسير واضحة ومكتوبة ومفصولة تماماً عن مصاريف البنك.",
    },
  },
  {
    title: { en: "Zero Sensitive Credentials Online", ar: "حماية كاملة لخصوصية البيانات" },
    body: {
      en: "We never collect National ID numbers, PINs, or online banking logins through website forms.",
      ar: "لا نطلب أبداً أرقام بطاقة قومية أو حسابات بنكية أو كلمات مرور عبر نماذج الموقع.",
    },
  },
  {
    title: { en: "Independent Multi-Bank Perspective", ar: "رؤية مستقلة متعددة البنوك" },
    body: {
      en: "We evaluate bank criteria objectively around your cash flow, tenure, and documentation — never forcing a mismatched loan.",
      ar: "نقارن متطلبات البنوك بموضوعية وفق تدفقاتك النقدية ومستنداتك دون توجيه قسري لبرنامج غير ملائم.",
    },
  },
];

export default function AboutPage() {
  const { lang, openCallbackModal } = useAtelier();

  return (
    <div className="bg-[#060605] text-[#F5F1E6]">
      {/* Cairo Story Hero */}
      <section className="atelier-obsidian-sheen border-b border-[#D8B159]/20 pb-16 pt-32 sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D8B159]">
                {lang === "ar" ? "عن ماني ميكرز مصر · القاهرة" : "ABOUT MONEY MAKERS EGYPT · CAIRO"}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#F5F1E6] sm:text-6xl">
                {lang === "ar" ? (
                  <>
                    <span>دعم حقيقي</span>{" "}
                    <span className="font-serif block text-[#D8B159]">لأهداف حقيقية.</span>
                  </>
                ) : (
                  <>
                    <span>Real Guidance.</span>{" "}
                    <span className="font-serif italic block font-semibold text-[#D8B159]">
                      Real People. Real Progress.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-[#F5F1E6]/82 sm:text-base">
                {lang === "ar"
                  ? "وُلدت ماني ميكرز مصر في القاهرة لسد فجوة حقيقية في سوق التمويل: بين تعقيد إجراءات البنوك من جهة، والوعود العشوائية غير المهنية على وسائل التواصل من جهة أخرى. نحن نوفر هيكلًا مؤسسياً واضحاً بروح إنسانية قريبة من العميل للأفراد والشركات على حد سواء."
                  : "Money Makers Egypt was founded in Cairo to bridge a real gap: between formal banking underwriting complexity on one side, and informal social-media loan brokerage on the other. We unite institutional-grade documentation structure with approachable human Cairo guidance for both individuals and companies."}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold">
                {[
                  { en: "Trustworthy", ar: "موثوق" },
                  { en: "Professional", ar: "احترافي" },
                  { en: "Transparent", ar: "شفاف" },
                  { en: "Approachable", ar: "قريب من العميل" },
                  { en: "Reliable", ar: "يمكن الاعتماد عليه" },
                ].map((attr, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-[#D8B159]/35 bg-[#0D0C09] px-3.5 py-1.5 text-[#E6D3A3]"
                  >
                    {attr[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 lg:col-span-6">
              <div className="relative col-span-6 h-80 overflow-hidden rounded-b-3xl rounded-t-[110px] border border-[#D8B159]/40 sm:h-96">
                <Image
                  src="/images/atelier-arch-hero.jpg"
                  alt={
                    lang === "ar"
                      ? "قوس معماري يطل على أفق القاهرة"
                      : "Architectural Cairo archway overlooking the skyline"
                  }
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-6 flex flex-col gap-4">
                <div className="relative h-44 overflow-hidden rounded-3xl border border-[#D8B159]/30 sm:h-48">
                  <Image
                    src="/images/atelier-travertine-courtyard.jpg"
                    alt={
                      lang === "ar"
                        ? "فناء الترافرتين المعماري في القاهرة"
                        : "Sunlit Cairo travertine architectural courtyard"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 overflow-hidden rounded-3xl border border-[#D8B159]/30 sm:h-44">
                  <Image
                    src="/images/flux-cairo-hq.jpg"
                    alt={
                      lang === "ar"
                        ? "مقر الشركات في القاهرة"
                        : "Modern Cairo corporate skyline"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sunlit Warm Cairo Travertine: 5 Core Pillars */}
      <section className="atelier-travertine-surface py-20 text-[#0B0A08] sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#544117]">
              {lang === "ar" ? "الركائز الخمس لمنهجيتنا" : "FIVE CORE PILLARS"}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#0B0A08] sm:text-5xl">
              {lang === "ar" ? "كيف نبني الثقة في كل ملف" : "Principles Behind Every Dossier"}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-2xl border border-[#544117]/20 bg-[#F4EFE6] p-6 shadow-[0_12px_30px_rgba(6,6,5,0.05)]"
              >
                <span className="font-serif italic text-3xl font-semibold text-[#544117]">
                  {pillar.index}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0B0A08]">{pillar.title[lang]}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#403314]">
                  {pillar.body[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Leadership Desk: Mahmoud Mansour */}
          <div className="mt-14 overflow-hidden rounded-[28px] border border-[#544117]/25 bg-[#0D0C09] text-[#F5F1E6] shadow-[0_24px_65px_rgba(6,6,5,0.18)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[340px]">
                <Image
                  src="/images/mg-advisory-handshake.jpg"
                  alt={
                    lang === "ar"
                      ? "مكتب القيادة التنفيذية لماني ميكرز مصر في القاهرة"
                      : "Money Makers Egypt executive advisory leadership desk in Cairo"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8B159]">
                    {lang === "ar" ? "مكتب القيادة التنفيذية" : "EXECUTIVE LEADERSHIP DESK"}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-[#F5F1E6] sm:text-4xl">
                    {lang === "ar" ? "محمود منصور" : "Mahmoud Mansour"}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#E6D3A3]">
                    {lang === "ar"
                      ? "القيادة التنفيذية وهيكلة التمويل المؤسسي · القاهرة"
                      : "Executive Leadership & Corporate Structuring · Cairo"}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F5F1E6]/80">
                    {lang === "ar"
                      ? "يشرف على هيكلة الملفات الائتمانية للشركات الكبرى والمشروعات المتوسطة، وتطوير معايير الشفافية وجودة الملفات المقدمة للبنوك المصرية."
                      : "Overseeing corporate credit architecture, institutional banking relationships, and Cairo file-quality standards across B2B and high-value B2C mandates."}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#F5F1E6]/12 pt-5">
                  <a
                    href="mailto:m.mansour@moneymakerseg.com"
                    dir="ltr"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8B159]/45 bg-[#15130E] px-5 py-2.5 text-xs font-semibold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6] sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-[#D8B159]" aria-hidden="true" />
                    <span>m.mansour@moneymakerseg.com</span>
                  </a>

                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F5F1E6]/65">
                    <MapPin className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                    <span>{lang === "ar" ? "القاهرة الكبرى، مصر" : "Greater Cairo, Egypt"}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imperial Obsidian-Bronze Velvet: Ethics Charter */}
      <section className="atelier-velvet-surface py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D8B159]">
                {lang === "ar" ? "ميثاق النزاهة والشفافية" : "CAIRO ETHICS CHARTER"}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#F5F1E6] sm:text-5xl">
                {lang === "ar" ? "قواعد لا نتنازل عنها" : "Standards We Never Compromise"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => openCallbackModal()}
              className="inline-flex items-center gap-2 rounded-full bg-[#D8B159] px-6 py-3 text-sm font-bold text-[#060605] transition-colors hover:bg-[#E6D3A3]"
            >
              <span>{lang === "ar" ? "تحدث مع فريق القاهرة" : "Connect With Our Team"}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ETHICS_POINTS.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-[#D8B159]/25 bg-[#060605]/55 p-6"
              >
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#D8B159]" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-[#F5F1E6]">{item.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/80">
                    {item.body[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
