"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const countryAssets = [
  { key: "egypt", map: "/countries/egypt-map.svg", flag: "/countries/egypt-flag.svg", mapWidth: 186, mapHeight: 170 },
  { key: "tunisia", map: "/countries/tunisia-map.svg", flag: "/countries/tunisia-flag.svg", mapWidth: 90, mapHeight: 192 },
  { key: "morocco", map: "/countries/morocco-map.svg", flag: "/countries/morocco-flag.svg", mapWidth: 180, mapHeight: 192 },
  { key: "sudan", map: "/countries/sudan-map.svg", flag: "/countries/sudan-flag.svg", mapWidth: 214, mapHeight: 192 },
  { key: "pakistan", map: "/countries/pakistan-map.svg", flag: "/countries/pakistan-flag.svg", mapWidth: 201, mapHeight: 192 },
  { key: "philippines", map: "/countries/philippines-map.svg", flag: "/countries/philippines-flag.svg", mapWidth: 110, mapHeight: 192 },
];

const pageCount = 4;

export function Countries({ locale, content }) {
  const [page, setPage] = useState(3);
  const offset = page === 3 ? 0 : page + 1;
  const visibleCountries = countryAssets.map((_, index) =>
    countryAssets[(index + offset) % countryAssets.length],
  );

  return (
    <section
      id="countries"
      aria-labelledby="countries-title"
      className="px-8  sm:px-13  mb-30 lg:px-15"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center">
        <header>
          <h2 id="countries-title" className="text-xl font-bold leading-[1.5] text-[#0a0a0a] sm:text-[30px]">
            {content.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[500px] text-xs text-[#4a5565] sm:text-[17px]">{content.description}</p>
        </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" dir={locale === "ar" ? "ltr" : "rtl"}>
          {visibleCountries.map((country) => (
            <ScrollReveal key={country.key} delay={countryAssets.findIndex((item) => item.key === country.key) * 0.06} className="h-full">
            <article
              id={country.key}
              className="flex h-full min-h-[232px] items-center justify-between gap-3 overflow-hidden rounded-[14px] border border-[#f3f4f6] bg-white px-4 py-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]"
              dir={locale === "ar" ? "ltr" : "rtl"}
            >
              <Image
                src={country.map}
                alt=""
                aria-hidden="true"
                width={country.mapWidth}
                height={country.mapHeight}
                className="h-auto max-h-[192px] w-auto max-w-[46%] shrink-0 object-contain"
              />
              <div className="flex min-w-0 flex-1 flex-col items-start gap-3 text-start" dir={locale === "ar" ? "rtl" : "ltr"}>
                <Image
                  src={country.flag}
                  alt={content[country.key]}
                  width={96}
                  height={64}
                  className="h-16 w-24 rounded-md object-contain"
                />
                <div className="w-full">
                  <h3 className="text-base font-bold leading-7 text-[#0a0f1c]">
                    {content[country.key]}
                  </h3>
                  <p className="text-xs font-medium leading-5 text-[#8c8c8c]">
                    {content[`${country.key}Type`]}
                  </p>
                  <Link
                    href="#contact"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-bold leading-6 text-[#6c5136] hover:text-[#4b3828]"
                  >
                    {content.browse}
                    <ChevronLeft size={12} className="rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>

        <nav className="mt-7 flex items-center justify-center gap-4" aria-label={content.paginationLabel} dir={locale === "ar" ? "rtl" : "ltr"}>
          <button
            type="button"
            onClick={() => setPage((current) => (current - 1 + pageCount) % pageCount)}
            className="rounded p-1 cursor-pointer text-[#163047] transition-colors hover:bg-[#f1ede8]"
            aria-label={content.previous}
          >
            <ChevronLeft size={17} className="rtl:rotate-180" />
          </button>
          <div className="flex items-center gap-2.5" role="group" aria-label={content.paginationLabel}>
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPage(index)}
                aria-label={`${content.page} ${index + 1}`}
                aria-current={page === index ? "page" : undefined}
                className={`h-2 cursor-pointer rounded-full transition-all ${page === index ? "w-9 bg-[#dcbc7f]" : "w-2 bg-[#e2e5ea] hover:bg-[#bdc3cc]"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPage((current) => (current + 1) % pageCount)}
            className="rounded p-1 text-[#b6bdc7] cursor-pointer transition-colors hover:bg-[#f1ede8] hover:text-[#163047]"
            aria-label={content.next}
          >
            <ChevronRight size={17} className="rtl:rotate-180" />
          </button>
        </nav>

        <ScrollReveal className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#contact"
            className="inline-flex min-h-11 items-center gap-1 rounded-md bg-[#73583e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#5f4833]"
          >
            {content.primaryCta}
            <ChevronLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            href="#about"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#73583e] hover:text-[#4b3828]"
          >
            {content.secondaryCta}
            <ChevronLeft size={16} className="ltr:rotate-180" aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
