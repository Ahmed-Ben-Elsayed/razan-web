"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal } from "../../shared/ScrollMotion";

const pages = 4;

export function Comments({ locale, content }) {
  
  const [activePage, setActivePage] = useState(3);

  return (
    <section
      id="comments"
      aria-labelledby="comments-title"
      className="px-8 sm:px-13 mb-30 lg:px-15"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-7xl">
        <ScrollReveal className="mb-10 text-center">
        <header>
          <h2 id="comments-title" className="text-2xl font-bold leading-[1.5] text-[#0a0a0a] sm:text-3xl">
            {content.title}
          </h2>
          <p className="mt-2 text-sm text-[#687386]">{content.description}</p>
        </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3" dir={locale === "ar" ? "rtl" : "ltr"}>
          {Array.from({ length: 3 }, (_, index) => (
            <ScrollReveal key={index} delay={index * 0.08}>
            <article
              className="h-full min-h-[172px] rounded-xl border border-[#eee9e5] bg-white p-4 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-5"
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Image
                    src="/comments/customer-avatar.png"
                    alt={content.author}
                    width={64}
                    height={64}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-bold text-[#171411] sm:text-sm">
                      {content.author}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] text-[#8c8c8c] sm:text-[12px]">
                      {content.role}
                    </p>
                  </div>
                </div>
                <span className="-mt-1 text-4xl font-bold leading-none text-[#e4bd73]" aria-hidden="true">
                  “
                </span>
              </div>
              <p className="mt-3 text-start text-xs leading-[1.65] text-[#424242] sm:text-sm">
                {content.quote}
              </p>
            </article>
            </ScrollReveal>
          ))}
        </div>

        <nav className="mt-7 flex items-center justify-center gap-3" aria-label={content.paginationLabel} dir={locale === "ar" ? "rtl" : "ltr"}>
          <button
            type="button"
            onClick={() => setActivePage((page) => (page - 1 + pages) % pages)}
            className="rounded p-1 cursor-pointer text-[#163047] transition-colors hover:bg-[#f1ede8]"
            aria-label={content.previous}
          >
            <ChevronLeft size={16} className="rtl:rotate-180" />
          </button>
          <div className="flex items-center gap-2" role="group" aria-label={content.paginationLabel}>
            {Array.from({ length: pages }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActivePage(index)}
                aria-label={`${content.page} ${index + 1}`}
                aria-current={activePage === index ? "page" : undefined}
                className={`h-2 cursor-pointer rounded-full transition-all ${activePage === index ? "w-9 bg-[#dcbc7f]" : "w-2 bg-[#e2e5ea] hover:bg-[#bdc3cc]"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActivePage((page) => (page + 1) % pages)}
            className="rounded p-1 cursor-pointer text-[#b6bdc7] transition-colors hover:bg-[#f1ede8] hover:text-[#163047]"
            aria-label={content.next}
          >
            <ChevronRight size={16} className="rtl:rotate-180" />
          </button>
        </nav>
      </div>
    </section>
  );
}
