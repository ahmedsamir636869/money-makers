"use client";

import { useState } from "react";
import { Copy, Check, ArrowUpRight, Info } from "lucide-react";
import { CHECKLIST_PROFILES } from "@/data/howItWorksData";
import { useAtelier } from "@/context/AtelierContext";

export function DocumentChecklist() {
  const { lang, announce, openCallbackModal } = useAtelier();
  const isAr = lang === "ar";

  const [profileId, setProfileId] = useState(CHECKLIST_PROFILES[0].id);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const profile =
    CHECKLIST_PROFILES.find((p) => p.id === profileId) ?? CHECKLIST_PROFILES[0];

  const readyCount = profile.docs.filter(
    (d) => checkedMap[`${profile.id}:${d.id}`]
  ).length;
  const totalCount = profile.docs.length;
  const pct = totalCount > 0 ? Math.round((readyCount / totalCount) * 100) : 0;

  const toggleDoc = (docId: string) => {
    const key = `${profile.id}:${docId}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copySummary = async () => {
    const lines = [
      `Money Makers — ${profile.label[lang]} (${readyCount}/${totalCount})`,
      ...profile.docs.map((d) => {
        const isReady = Boolean(checkedMap[`${profile.id}:${d.id}`]);
        return `${isReady ? "[x]" : "[ ]"} ${d.label[lang]}`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      announce(
        isAr
          ? "تم نسخ ملخص قائمة المستندات"
          : "Document checklist summary copied to clipboard"
      );
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      announce(
        isAr ? "تعذر النسخ التلقائي" : "Unable to copy automatically"
      );
    }
  };

  return (
    <section
      id="checklist"
      tabIndex={-1}
      aria-labelledby="checklist-heading"
      className="scroll-mt-24 rounded-3xl border border-[#2A2518] bg-[#0B0A08] p-5 sm:p-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D8B159]">
            {isAr ? "قائمة جاهزية 7 فئات" : "7-PROFILE READINESS CHECKLIST"}
          </p>
          <h2
            id="checklist-heading"
            className="font-display text-2xl font-bold text-[#F7F4EC] sm:text-4xl"
          >
            {isAr ? "اختبر اكتمال مستنداتك" : "Check Your File Readiness"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-end">
            <p className="text-xs font-semibold text-[#B5AA92]">
              {isAr ? "جاهزية الأوراق" : "File Readiness"}
            </p>
            <p className="font-display text-xl font-bold text-[#D8B159] mm-tabular">
              {readyCount} / {totalCount} ({pct}%)
            </p>
          </div>
        </div>
      </div>

      {/* 7-Profile Selector Strip (Smooth Single-Row Snap Scroll + 44px Touch Height) */}
      <div className="atelier-no-scrollbar -mx-2 mb-6 flex snap-x snap-mandatory gap-2 overflow-x-auto whitespace-nowrap px-2 pb-2">
        {CHECKLIST_PROFILES.map((item) => {
          const active = item.id === profile.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setProfileId(item.id)}
              aria-pressed={active}
              className={`min-h-[44px] shrink-0 snap-start cursor-pointer whitespace-nowrap rounded-full border px-4 text-xs font-bold transition-colors ${
                active
                  ? "border-[#D8B159] bg-[#D8B159] text-[#050504]"
                  : "border-[#2A2518] bg-[#12100C] text-[#E6D3A3] hover:border-[#544117] hover:text-[#F7F4EC]"
              }`}
            >
              {item.label[lang]}
            </button>
          );
        })}
      </div>

      {/* Native Progress Bar */}
      <div className="mb-6 space-y-1.5">
        <label htmlFor="doc-readiness-progress" className="sr-only">
          {isAr ? "نسبة اكتمال المستندات" : "Document checklist completion"}
        </label>
        <progress
          id="doc-readiness-progress"
          max={totalCount}
          value={readyCount}
          className="h-2.5 w-full overflow-hidden rounded-full accent-[#D8B159]"
        />
      </div>

      {/* Document Checkboxes */}
      <ul className="space-y-2.5">
        {profile.docs.map((doc) => {
          const key = `${profile.id}:${doc.id}`;
          const checked = Boolean(checkedMap[key]);
          return (
            <li
              key={key}
              className={`rounded-2xl border p-4 transition-colors ${
                checked
                  ? "border-[#D8B159]/55 bg-[#16130C]/90"
                  : "border-[#2A2518] bg-[#12100C]"
              }`}
            >
              <label className="flex cursor-pointer items-start gap-3.5">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleDoc(doc.id)}
                  className="mm-check mt-0.5"
                />
                <span className="flex-1 space-y-1">
                  <span
                    className={`block text-sm font-bold ${
                      checked ? "text-[#D8B159]" : "text-[#F7F4EC]"
                    }`}
                  >
                    {doc.label[lang]}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#B5AA92]">
                    <Info
                      className="h-3.5 w-3.5 shrink-0 text-[#D8B159]"
                      aria-hidden="true"
                    />
                    <span>{doc.why[lang]}</span>
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {/* Action Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2518] pt-5">
        <button
          type="button"
          onClick={copySummary}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#2A2518] bg-[#12100C] px-4 text-xs font-semibold text-[#E6D3A3] hover:border-[#D8B159] hover:text-[#F7F4EC]"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[#D8B159]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-[#D8B159]" aria-hidden="true" />
          )}
          <span>
            {copied
              ? isAr
                ? "تم النسخ"
                : "Copied"
              : isAr
              ? "نسخ ملخص الأوراق"
              : "Copy Checklist Summary"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openCallbackModal(profile.id)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#D8B159] px-5 text-xs font-bold text-[#050504] transition-colors hover:bg-[#F7F4EC] sm:text-sm"
        >
          <span>
            {isAr
              ? "أرسل حالة ملفي للمراجعة المهنية"
              : "Send My File Status for Review"}
          </span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 text-[11px] text-[#B5AA92]">
        {isAr
          ? "تعكس هذه القائمة جاهزية التنظيم المستندي فقط وليست موافقة مسبقة من أي بنك."
          : "This readiness gauge reflects document preparation completeness only — not a bank credit decision or pre-approval."}
      </p>
    </section>
  );
}
