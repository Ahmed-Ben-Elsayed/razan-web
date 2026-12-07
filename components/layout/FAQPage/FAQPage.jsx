"use client";

import { useState } from "react";
import { Plus, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const questionCategories = [
  "process",
  "terms",
  "terms",
  "workforce",
  "workforce",
  "process",
  "support",
  "support",
];

export function FAQPage({ locale, content }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openQuestion, setOpenQuestion] = useState(
    content.items.length > 0 ? 0 : -1,
  );
  const categories = [
    { id: "all", label: content.categories.all },
    { id: "process", label: content.categories.process },
    { id: "terms", label: content.categories.terms },
    { id: "workforce", label: content.categories.workforce },
    { id: "support", label: content.categories.support },
  ];
  const questions = content.items.map((item, index) => ({
    ...item,
    id: index,
    category: questionCategories[index] ?? "workforce",
  }));
  const visibleQuestions = questions.filter(
    (item) => activeCategory === "all" || item.category === activeCategory,
  );
  const numberFormatter = new Intl.NumberFormat(locale);

  function selectCategory(category) {
    setActiveCategory(category);
    const firstQuestion = questions.find(
      (item) => category === "all" || item.category === category,
    );
    setOpenQuestion(firstQuestion?.id ?? -1);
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
              {categories.map(({ id, label }) => {
                const count =
                  id === "all"
                    ? questions.length
                    : questions.filter((item) => item.category === id).length;
                const isActive = activeCategory === id;

                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectCategory(id)}
                    className={`flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 text-start text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#d4b06e] bg-[#d4b06e] text-[#171411]"
                        : "border-[#eee9e5] bg-white text-[#34302b] hover:border-[#d4b06e]"
                    }`}
                  >
                    <span>{label}</span>
                    <span className="rounded border border-[#e7dfd5] bg-white px-1.5 py-0.5 text-[10px] text-[#73583e]">
                      {numberFormatter.format(count)}
                    </span>
                  </button>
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
            {visibleQuestions.map(({ id, question, answer }, index) => {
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
          </div>
        </div>
      </div>
    </section>
  );
}
