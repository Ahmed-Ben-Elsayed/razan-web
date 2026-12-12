"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

export function FAQPage({ locale, content }) {
  const [openQuestion, setOpenQuestion] = useState(
    content.items[0]?.id ?? -1,
  );
  const categories = [
    {
      id: "all",
      label: content.allCategoriesLabel,
      count: content.totalQuestionsCount,
    },
    ...content.categories,
  ];
  const questions = content.items;
  const numberFormatter = new Intl.NumberFormat(locale);

  function getPageHref(page, categoryId = content.activeCategoryId) {
    const query = new URLSearchParams();
    if (page > 1) query.set("page", String(page));
    if (categoryId !== "all") query.set("category", categoryId);
    const search = query.toString();
    return search ? `/faq?${search}` : "/faq";
  }

  return (
    <section
      id="faq-list"
      aria-labelledby="faq-list-title"
      className="flex-1 bg-[#fcfaf8] px-4 sm:px-8  lg:px-10 mt-15 mb-25"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="faq-list-title" className="sr-only">
          {content.questionsLabel}
        </h2>

        <div
          dir="rtl"
          className="mt-7 grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-8"
        >
          <aside dir={locale === "ar" ? "rtl" : "ltr"}>
            <ScrollReveal className="space-y-4">
            <div className="space-y-2">
              <h2 className="sr-only">{content.categoriesLabel}</h2>
              {categories.map(({ id, label, count }) => {
                const isActive = content.activeCategoryId === id;

                return (
                  <Link
                    key={id}
                    scroll={false}
                    href={getPageHref(1, id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 text-start text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#d4b06e] bg-[#d4b06e] text-[#171411]"
                        : "border-[#eee9e5] bg-white text-[#34302b] hover:border-[#d4b06e]"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      aria-label={numberFormatter.format(count)}
                      className={`inline-flex min-w-6 items-center justify-center rounded-full px-2 py-1 text-[11px] font-bold ${
                        isActive
                          ? "bg-white/35 text-[#171411]"
                          : "bg-[#f5f1ec] text-[#73583e]"
                      }`}
                    >
                      {numberFormatter.format(count)}
                    </span>
                  </Link>
                );
              })}
            </div>

            <section className="rounded-xl bg-[#211b15] px-4 py-5 text-white">
              <h2 className="text-sm font-bold">{content.ctaTitle}</h2>
              <p className="mt-2 text-xs leading-5 text-white/70">
                {content.ctaDescription}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-md bg-white/10 px-3 text-xs font-semibold transition-colors hover:bg-white/15"
              >
                <span>{content.ctaButton}</span>
                <Send size={13} aria-hidden="true" />
              </Link>
            </section>
            </ScrollReveal>
          </aside>

          <div dir={locale === "ar" ? "rtl" : "ltr"} className="space-y-2.5">
            {questions.map(({ id, question, answer }, index) => {
              const isOpen = id === openQuestion;
              const answerId = `faq-page-answer-${id}`;

              return (
                <ScrollReveal key={id} delay={index * 0.05}>
                <article
                  className={`overflow-hidden rounded-lg border transition-colors ${
                    isOpen
                      ? "border-[#73583e] bg-[#73583e] text-white"
                      : "border-[#eee9e5] bg-white text-[#171411]"
                  }`}
                >
                  <h2>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenQuestion(isOpen ? -1 : id)}
                      className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-start text-xs font-semibold sm:min-h-12 sm:px-5 sm:text-sm"
                    >
                      <span>{question}</span>
                      <Plus
                        size={16}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </button>
                  </h2>
                  <div
                    id={answerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`px-4 pb-4 text-[11px] leading-6 text-white/80 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:px-5 sm:text-xs ${
                          isOpen
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-1 opacity-0"
                        }`}
                      >
                        {answer}
                      </p>
                    </div>
                  </div>
                </article>
                </ScrollReveal>
              );
            })}
            {questions.length === 0 && (
              <p className="py-12 text-center text-sm text-[#8c8279]">
                {content.emptyState}
              </p>
            )}
          </div>
        </div>

        {content.pagination.totalPages > 1 && (
          <nav
            aria-label={content.paginationLabel}
            className="mt-7 flex items-center justify-center gap-2"
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            <Link
              href={getPageHref(content.pagination.page - 1)}
              aria-label={content.previousPageLabel}
              aria-disabled={!content.pagination.hasPrevPage}
              tabIndex={content.pagination.hasPrevPage ? 0 : -1}
              className={`flex size-8 items-center justify-center rounded-full bg-[#73583e] text-white ${
                content.pagination.hasPrevPage
                  ? "cursor-pointer"
                  : "pointer-events-none opacity-35"
              }`}
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
            </Link>
            {Array.from(
              { length: content.pagination.totalPages },
              (_, index) => {
                const pageNumber = index + 1;
                return (
                  <Link
                    key={pageNumber}
                    href={getPageHref(pageNumber)}
                    aria-current={
                      content.pagination.page === pageNumber ? "page" : undefined
                    }
                    className={`flex size-8 items-center justify-center rounded-full text-xs ${
                      content.pagination.page === pageNumber
                        ? "bg-[#dcbc7f] font-bold text-[#33271c]"
                        : "text-[#8c8279] hover:bg-white"
                    }`}
                  >
                    {numberFormatter.format(pageNumber)}
                  </Link>
                );
              },
            )}
            <Link
              href={getPageHref(content.pagination.page + 1)}
              aria-label={content.nextPageLabel}
              aria-disabled={!content.pagination.hasNextPage}
              tabIndex={content.pagination.hasNextPage ? 0 : -1}
              className={`flex size-8 items-center justify-center rounded-full bg-[#dcbc7f] text-white ${
                content.pagination.hasNextPage
                  ? "cursor-pointer"
                  : "pointer-events-none opacity-35"
              }`}
            >
              <ChevronRight size={16} className="rtl:rotate-180" />
            </Link>
          </nav>
        )}
      </div>
    </section>
  );
}
