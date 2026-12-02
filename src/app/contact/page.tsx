"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Lock, Mail, MapPin, Send, ShieldCheck } from "lucide-react";
import { SITE_EMAILS, SPECIALTIES } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

export default function ContactPage() {
  const { lang } = useAtelier();
  const [segment, setSegment] = useState<"B2C" | "B2B">("B2C");
  const [track, setTrack] = useState(SPECIALTIES[0].id);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [egpRange, setEgpRange] = useState("EGP 500K – 2M");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) return;
    const ref = `MM-CAI-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(ref);
  };

  const resetForm = () => {
    setReferenceId(null);
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setConsent(false);
  };

  return (
    <div className="bg-[#060605] text-[#F5F1E6]">
      <section className="atelier-obsidian-sheen pb-20 pt-32 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D8B159]">
              {lang === "ar" ? "تواصل مع مكتب القاهرة" : "CAIRO ADVISORY CONTACT DESK"}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#F5F1E6] sm:text-6xl">
              {lang === "ar" ? (
                <>
                  <span>ابدأ محادثة واضحة</span>{" "}
                  <span className="font-serif text-[#D8B159]">حول ملفك التمويلي</span>
                </>
              ) : (
                <>
                  <span>Begin Your</span>{" "}
                  <span className="font-serif italic font-semibold text-[#D8B159]">
                    Cairo Consultation
                  </span>
                </>
              )}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#F5F1E6]/80 sm:text-base">
              {lang === "ar"
                ? "شارك بيانات التواصل الأساسية فقط لتنسيق مكالمة فحص الأهلية ونطاق الأتعاب المكتوب — لا نطلب أي أرقام هوية أو بيانات بنكية عبر الإنترنت."
                : "Share basic contact details only so our Cairo specialists can schedule your eligibility diagnostic — zero National ID numbers or bank account credentials collected online."}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Intake Form */}
            <div className="rounded-[28px] border border-[#D8B159]/30 bg-[#0D0C09] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:p-9 lg:col-span-7">
              {referenceId ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D8B159]/50 bg-[#16130C] text-[#D8B159]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-[#F5F1E6] sm:text-3xl">
                    {lang === "ar"
                      ? "تم استلام طلب الاستشارة بنجاح"
                      : "Cairo Consultation Request Confirmed"}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#F5F1E6]/78">
                    {lang === "ar"
                      ? "شكراً لتواصلك مع ماني ميكرز مصر. سيتواصل معك مستشارنا المختص خلال أوقات العمل في القاهرة لمراجعة احتياجك بوضوح."
                      : "Thank you for contacting Money Makers Egypt. An advisory specialist will reach out during Cairo business hours to review eligibility and written terms."}
                  </p>

                  <div className="mx-auto mt-6 max-w-xs rounded-2xl border border-[#D8B159]/40 bg-[#15130E] px-5 py-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6D3A3]">
                      {lang === "ar" ? "الرقم المرجعي للاستشارة" : "Consultation Reference"}
                    </p>
                    <p
                      dir="ltr"
                      className="tabular-nums-clean mt-1.5 text-xl font-bold text-[#D8B159]"
                    >
                      {referenceId}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 min-h-[44px] cursor-pointer rounded-full border border-[#D8B159]/45 px-6 py-2.5 text-xs font-bold text-[#E6D3A3] transition-colors hover:bg-[#D8B159] hover:text-[#060605]"
                  >
                    {lang === "ar" ? "إرسال طلب جديد" : "Submit Another Inquiry"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F1E6]/10 pb-4">
                    <h2 className="text-lg font-bold text-[#F5F1E6]">
                      {lang === "ar" ? "نموذج طلب الاستشارة" : "Advisory Intake Form"}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B159]/30 bg-[#15130E] px-3 py-1 text-[11px] font-semibold text-[#E6D3A3]">
                      <Lock className="h-3 w-3 text-[#D8B159]" aria-hidden="true" />
                      <span>
                        {lang === "ar" ? "بدون بيانات بنكية حساسة" : "Zero sensitive IDs online"}
                      </span>
                    </span>
                  </div>

                  {/* B2C / B2B Segment Toggle */}
                  <div>
                    <span className="block text-xs font-semibold text-[#E6D3A3]">
                      {lang === "ar" ? "اختر القطاع" : "Select Client Segment"}
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 rounded-2xl border border-[#F5F1E6]/12 bg-[#15130E] p-1.5">
                      {(["B2C", "B2B"] as const).map((seg) => (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => setSegment(seg)}
                          aria-pressed={segment === seg}
                          className={`min-h-[44px] cursor-pointer rounded-xl py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                            segment === seg
                              ? "bg-[#D8B159] text-[#060605]"
                              : "text-[#F5F1E6]/75 hover:text-[#F5F1E6]"
                          }`}
                        >
                          {seg === "B2C"
                            ? lang === "ar"
                              ? "قطاع الأفراد (B2C)"
                              : "Individuals (B2C)"
                            : lang === "ar"
                              ? "قطاع الشركات (B2B)"
                              : "Companies (B2B)"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Track & EGP Bracket */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-track"
                        className="block text-xs font-semibold text-[#E6D3A3]"
                      >
                        {lang === "ar" ? "مسار التمويل المطلوب" : "Financing Track"}
                      </label>
                      <select
                        id="contact-track"
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-3 text-sm text-[#F5F1E6] focus:border-[#D8B159] focus:outline-none"
                      >
                        {SPECIALTIES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.segment} — {s.title[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-egp"
                        className="block text-xs font-semibold text-[#E6D3A3]"
                      >
                        {lang === "ar" ? "النطاق التمويلي المستهدف" : "Target EGP Range"}
                      </label>
                      <select
                        id="contact-egp"
                        value={egpRange}
                        onChange={(e) => setEgpRange(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-3 text-sm text-[#F5F1E6] focus:border-[#D8B159] focus:outline-none"
                      >
                        <option value="EGP 100K – 500K">
                          {lang === "ar" ? "١٠٠ ألف – ٥٠٠ ألف ج.م" : "EGP 100K – 500K"}
                        </option>
                        <option value="EGP 500K – 2M">
                          {lang === "ar" ? "٥٠٠ ألف – ٢ مليون ج.م" : "EGP 500K – 2M"}
                        </option>
                        <option value="EGP 2M – 10M">
                          {lang === "ar" ? "٢ مليون – ١٠ ملايين ج.م" : "EGP 2M – 10M"}
                        </option>
                        <option value="EGP 10M – 50M+">
                          {lang === "ar" ? "١٠ ملايين – ٥٠ مليون+ ج.م" : "EGP 10M – 50M+"}
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Name & Egyptian Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#E6D3A3]"
                      >
                        {lang === "ar" ? "الاسم الكامل *" : "Full Name *"}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === "ar" ? "مثال: أحمد الشريف" : "e.g. Ahmed El-Sherif"}
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-3 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#E6D3A3]"
                      >
                        {lang === "ar" ? "رقم الموبايل المصري *" : "Egyptian Mobile *"}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+20 10X XXX XXXX"
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-3 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#E6D3A3]"
                    >
                      {lang === "ar" ? "البريد الإلكتروني" : "Email Address"}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-3 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                    />
                  </div>

                  {/* Optional Non-Sensitive Summary */}
                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-semibold text-[#E6D3A3]"
                    >
                      {lang === "ar"
                        ? "نبذة عامة عن هدف التمويل (اختياري — بدون أرقام شخصية أو بنكية)"
                        : "Brief Financing Goal (Optional — Do Not Enter IDs or Account Numbers)"}
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === "ar"
                          ? "مثال: توسيع فرع جديد في القاهرة الجديدة أو تمويل سيارة..."
                          : "e.g. Expanding a New Cairo branch, fleet renewal, or home mortgage..."
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#F5F1E6]/16 bg-[#15130E] px-3.5 py-3 text-sm text-[#F5F1E6] placeholder:text-[#F5F1E6]/35 focus:border-[#D8B159] focus:outline-none"
                    />
                  </div>

                  {/* Mandatory Compliance Consent */}
                  <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border border-[#D8B159]/25 bg-[#16130C]/80 p-4 text-xs leading-relaxed text-[#F5F1E6]/85">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mm-check mt-0.5"
                    />
                    <span>
                      {lang === "ar"
                        ? "أوافق على تواصل ماني ميكرز مصر معي بخصوص استشارتي، وأتفهم أن ماني ميكرز شريك تيسير مستقل وليست بنكاً وأن الموافقة النهائية تخص البنك المموّل وحده."
                        : "I authorize Money Makers Egypt to contact me regarding this inquiry, and I acknowledge Money Makers is an independent facilitation partner (not a bank) and final loan approval rests solely with the lending bank."}
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D8B159] px-7 py-4 text-sm font-bold text-[#060605] transition-colors hover:bg-[#E6D3A3]"
                  >
                    <span>
                      {lang === "ar" ? "إرسال طلب الاستشارة للقاهرة" : "Submit Cairo Inquiry"}
                    </span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: 3 Official Cairo Business Email Cards + Visual */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="relative h-56 overflow-hidden rounded-[26px] border border-[#D8B159]/35">
                <Image
                  src="/images/flux-hero-portal.jpg"
                  alt={
                    lang === "ar"
                      ? "بوابة مكتب القاهرة للاستشارات التمويلية"
                      : "Cairo architectural stone portal"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060605]/90 via-[#060605]/30 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-[#E6D3A3]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <MapPin className="h-4 w-4 text-[#D8B159]" aria-hidden="true" />
                    <span>{lang === "ar" ? "القاهرة الكبرى، مصر" : "Greater Cairo, Egypt"}</span>
                  </span>
                  <span className="text-[#F5F1E6]/75">
                    {lang === "ar" ? "الأحد – الخميس" : "Sun – Thu · Cairo"}
                  </span>
                </div>
              </div>

              {SITE_EMAILS.map((desk) => (
                <div
                  key={desk.id}
                  className="rounded-[24px] border border-[#D8B159]/24 bg-[#0D0C09] p-5 transition-colors hover:border-[#D8B159]/55"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D8B159]">
                    {desk.role[lang]}
                  </p>
                  {desk.person && (
                    <p className="mt-1 text-base font-bold text-[#F5F1E6]">{desk.person[lang]}</p>
                  )}
                  <a
                    href={`mailto:${desk.email}`}
                    dir="ltr"
                    className="mt-2.5 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#E6D3A3] transition-colors hover:text-[#D8B159]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                    <span>{desk.email}</span>
                  </a>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F5F1E6]/72">
                    {desk.scope[lang]}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl border border-[#D8B159]/25 bg-[#16130C]/80 p-4 text-xs leading-relaxed text-[#F5F1E6]/82">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B159]" aria-hidden="true" />
                  <span>
                    {lang === "ar"
                      ? "تُناقش تفاصيل المستندات السرية حصراً خلال الجلسات المباشرة المنظمة — لا تُرسل أبداً عبر نماذج عامة."
                      : "Confidential supporting records are reviewed only during structured consultations — never uploaded to public web forms."}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
