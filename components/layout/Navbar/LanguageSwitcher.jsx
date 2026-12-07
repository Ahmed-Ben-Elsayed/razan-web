"use client";

import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher({ locale, label, compact = false }) {
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={nextLocale}
      aria-label={label}
      className={`inline-flex h-8 items-center gap-1 rounded-[7px] border border-[#d4b06e] text-[13px] font-semibold text-[#c39d5b] ${compact ? "px-2 text-[12px]" : "px-3"}`}
    >
      <Image src="/nav/language.svg" alt="" width={16} height={16} />
      <span>{nextLocale.toUpperCase()}</span>
    </Link>
  );
}
