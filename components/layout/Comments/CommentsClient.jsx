"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MessageSquarePlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "../../shared/ScrollMotion";

const commentsPerPage = 3;

export function CommentsClient({ locale, content, comments }) {
  const t = useTranslations("Comments");
  const [activePage, setActivePage] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const pageCount = Math.ceil(comments.length / commentsPerPage);
  const visibleComments = comments.slice(
    activePage * commentsPerPage,
    (activePage + 1) * commentsPerPage,
  );

  useEffect(() => {
    if (shouldReduceMotion || pageCount < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setDirection(1);
      setActivePage((currentPage) => (currentPage + 1) % pageCount);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [pageCount, shouldReduceMotion]);

  function goToPage(nextPage) {
    const nextPageIndex = (nextPage + pageCount) % pageCount;

    if (nextPageIndex === activePage) {
      return;
    }

    setDirection(
      nextPageIndex > activePage ||
        (activePage === pageCount - 1 && nextPageIndex === 0)
        ? 1
        : -1,
    );
    setActivePage(nextPageIndex);
  }

  return (
    <section
      id="comments"
      aria-labelledby="comments-title"
      className="mb-30 px-8 sm:px-13 lg:px-15"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-7xl">
        <ScrollReveal className="mb-10 text-center">
          <header>
            <h2
              id="comments-title"
              className="text-2xl font-bold leading-[1.5] text-[#0a0a0a] sm:text-3xl"
            >
              {content.title}
            </h2>
            <p className="mt-2 text-sm text-[#687386]">
              {content.description}
            </p>
          </header>
        </ScrollReveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePage}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3"
            dir={locale === "ar" ? "rtl" : "ltr"}
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: direction * (locale === "ar" ? -36 : 36),
                  }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion
                ? undefined
                : {
                    opacity: 0,
                    x: direction * (locale === "ar" ? 36 : -36),
                  }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.24,
              ease: "easeOut",
            }}
          >
            {visibleComments.length > 0 ? (
              visibleComments.map((comment, index) => (
              <ScrollReveal key={comment.id} delay={index * 0.08}>
                <article className="h-full min-h-[172px] rounded-xl border border-[#eee9e5] bg-white p-4 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Image
                        src={comment.url || "/comments/customer-avatar.png"}
                        alt={comment.name}
                        width={64}
                        height={64}
                        className="h-9 w-9 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-xs font-bold text-[#171411] sm:text-sm">
                          {comment.name}
                        </h3>
                        <p className="mt-0.5 truncate text-[11px] text-[#8c8c8c] sm:text-[12px]">
                          {comment.job}
                        </p>
                      </div>
                    </div>
                    <span
                      className="-mt-1 text-4xl font-bold leading-none text-[#e4bd73]"
                      aria-hidden="true"
                    >
                      “
                    </span>
                  </div>
                  <p className="mt-3 text-start text-xs leading-[1.65] text-[#424242] sm:text-sm">
                    {comment.comment}
                  </p>
                </article>
              </ScrollReveal>
              ))
            ) : (
              <p className="col-span-full text-center text-sm text-[#687386]">
                {t("emptyState")}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {pageCount > 1 && (
          <nav
            className="mt-7 flex items-center justify-center gap-3"
            aria-label={content.paginationLabel}
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            <button
              type="button"
              onClick={() => goToPage(activePage - 1)}
              className="cursor-pointer rounded p-1 text-[#163047] transition-colors hover:bg-[#f1ede8]"
              aria-label={content.previous}
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
            </button>
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label={content.paginationLabel}
            >
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToPage(index)}
                  aria-label={`${content.page} ${index + 1}`}
                  aria-current={activePage === index ? "page" : undefined}
                  className={`h-2 cursor-pointer rounded-full transition-all ${activePage === index ? "w-9 bg-[#dcbc7f]" : "w-2 bg-[#e2e5ea] hover:bg-[#bdc3cc]"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goToPage(activePage + 1)}
              className="cursor-pointer rounded p-1 text-[#b6bdc7] transition-colors hover:bg-[#f1ede8] hover:text-[#163047]"
              aria-label={content.next}
            >
              <ChevronRight size={16} className="rtl:rotate-180" />
            </button>
          </nav>
        )}

        <div className="mt-8 flex justify-center">
          <Link
            href="/review"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#73583e] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5f4833] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73583e]"
          >
            {content.addReview || t("addReview")}
            <MessageSquarePlus size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
