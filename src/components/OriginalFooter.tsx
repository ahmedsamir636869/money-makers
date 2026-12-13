"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail, MapPin, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE_EMAILS } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

const FOOTER_LINKS = [
  { href: "/", en: "Home", ar: "الرئيسية" },
  { href: "/financing-solutions", en: "Solutions", ar: "حلول التمويل" },
  { href: "/services", en: "Services", ar: "خدماتنا" },
  { href: "/how-it-works", en: "How It Works", ar: "خطوات التعامل" },
  { href: "/about", en: "About Us", ar: "عن الشركة" },
  { href: "/contact", en: "Contact Us", ar: "تواصل معانا" },
];

export function OriginalFooter() {
  const { lang, toggleLang, openCallbackModal } = useAtelier();

  return (
    <footer className="relative border-t border-[#D8B159]/20 bg-[#060605] text-[#F5F1E6]">
      <div className="mx-auto max-w-[1380px] px-4 pt-16 pb-28 sm:px-6 lg:px-8 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-11 w-11" decorative />
              <div>
                <p className="font-atelier-sans text-base font-bold tracking-[0.16em] text-[#F5F1E6]">
                  MONEY MAKERS
                </p>
                <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#D8B159]">
                  {lang === "ar"
                    ? "التمويل البنكي بشكل أوضح."
                    : "Bank Financing, Made Clearer."}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F5F1E6]/78">
              {lang === "ar"
                ? "Money Makers Egypt شركة مستقلة لتسهيل إجراءات التمويل البنكي. بنساعد الأفراد والشركات يفهموا خيارات التمويل المناسبة ليهم، ويجهزوا ملفاتهم ويتابعوا طلباتهم مع البنوك."
                : "Money Makers Egypt is an independent financing facilitation company. We help individuals and businesses understand relevant bank financing options, prepare their applications and follow up with banks."}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openCallbackModal()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D8B159] px-5 py-2.5 text-xs font-bold text-[#060605] transition-colors hover:bg-[#E6D3A3]"
              >
                <span>{lang === "ar" ? "احجز استشارة" : "Book a Consultation"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D8B159]/35 bg-[#0D0C09] px-4 py-2.5 text-xs font-semibold text-[#E6D3A3] transition-colors hover:border-[#D8B159]"
              >
                <Globe className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                <span>{lang === "en" ? "العربية" : "English"}</span>
              </button>
            </div>
          </div>

          {/* 6-Page Navigation */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D8B159]">
              {lang === "ar" ? "روابط الموقع" : "Navigation"}
            </p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm text-[#F5F1E6]/80 transition-colors hover:text-[#D8B159]"
                  >
                    <span>{item[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D8B159]">
              {lang === "ar" ? "طرق التواصل الرسمية" : "Official Contact Channels"}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3.5">
              {SITE_EMAILS.map((desk) => (
                <div
                  key={desk.id}
                  className="rounded-2xl border border-[#F5F1E6]/10 bg-[#0D0C09] px-4 py-3.5 transition-colors hover:border-[#D8B159]/35"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#E6D3A3]">
                      {desk.role[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#F5F1E6]/55">
                      <MapPin className="h-3 w-3 text-[#D8B159]" aria-hidden="true" />
                      {lang === "ar" ? "القاهرة الكبرى، مصر" : "Greater Cairo, Egypt"}
                    </span>
                  </div>
                  <a
                    href={`mailto:${desk.email}`}
                    dir="ltr"
                    className="mt-1.5 inline-flex items-center gap-2 break-all text-sm font-medium text-[#F5F1E6] transition-colors hover:text-[#D8B159]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#D8B159]" aria-hidden="true" />
                    <span>{desk.email}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mandatory Independent Financing Facilitation Disclosure */}
        <div className="mt-12 rounded-2xl border border-[#D8B159]/25 bg-[#16130C]/80 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D8B159]" aria-hidden="true" />
            <div className="space-y-1.5 text-xs leading-relaxed text-[#F5F1E6]/82">
              <p className="font-semibold text-[#E6D3A3]">
                {lang === "ar"
                  ? "توضيح مهم عن طبيعة خدماتنا"
                  : "Independent Financing Facilitation Disclosure"}
              </p>
              <p>
                {lang === "ar"
                  ? "Money Makers Egypt مش بنك أو جهة بتقدم التمويل بشكل مباشر. تفاصيل خدمتنا وأتعابها بنوضحها كتابةً، وهي منفصلة عن مصاريف البنك. الشركة لا تحصل على أي مصاريف إدارية قبل بدء التعامل. التعامل من خلال مقر الشركة فقط ومع فريق الشركة، وأي تعامل مالي مع Money Makers بيتم حصريًا من خلال إدارة حسابات الشركة. الموافقة على التمويل وسعر الفائدة وصرف التمويل بيخضعوا لقرار البنك وشروطه."
                  : "Money Makers Egypt is not a bank or direct lender. Our service terms and fees are explained in writing and are separate from bank charges. We do not charge administrative fees before engagement begins. Dealings take place exclusively at our company premises with our team, and all financial transactions with Money Makers are handled by our Accounts Department. Financing approval, interest rates and disbursement are subject to the lending bank’s decision and terms."}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#F5F1E6]/10 pt-6 text-xs text-[#F5F1E6]/62 sm:flex-row sm:items-center">
          <p>
            {lang === "ar"
              ? "© 2026 Money Makers Egypt. جميع الحقوق محفوظة."
              : "© 2026 Money Makers Egypt. All rights reserved."}
          </p>
          <p>
            {lang === "ar"
              ? "توجيه واضح. فريق معاك. قرارات مبنية على فهم. | القاهرة الكبرى، مصر"
              : "Clear Guidance. Real People. Informed Decisions. | Greater Cairo, Egypt"}
          </p>
        </div>
      </div>
    </footer>
  );
}
