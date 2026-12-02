"use client";

import Link from "next/link";
import { useAtelier } from "@/context/AtelierContext";

interface BreadcrumbItem {
  href: string;
  label: { en: string; ar: string };
}

export function Breadcrumbs({ current }: { current: BreadcrumbItem }) {
  const { lang } = useAtelier();
  const isAr = lang === "ar";

  return (
    <nav
      aria-label={isAr ? "مسار الصفحة" : "Breadcrumbs"}
      className="mm-breadcrumb text-xs font-medium"
    >
      <ol>
        <li>
          <Link
            href="/"
            className="text-[#B5AA92] transition-colors hover:text-[#D8B159]"
          >
            {isAr ? "الرئيسية" : "Home"}
          </Link>
        </li>
        <li>
          <Link
            href={current.href}
            aria-current="page"
            className="font-semibold text-[#D8B159]"
          >
            {current.label[lang]}
          </Link>
        </li>
      </ol>
    </nav>
  );
}
