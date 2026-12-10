"use client";

import { useState } from "react";
import { Plus, Send } from "lucide-react";
import { ScrollReveal } from "../../shared/ScrollMotion";
import { Link } from "@/i18n/navigation";

export function FAQ({ locale, content }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mb-30 px-8  sm:mb-30 sm:px-6 lg:px-10"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-5xl">
        <ScrollReveal className="mb-8 text-center sm:mb-10">
        <header>
          <h2
            id="faq-title"
            className="text-2xl font-bold leading-[1.5] text-[#171411] sm:text-3xl"
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-[#687386] sm:text-sm">
            {content.description}
          </p>
        </header>
        </ScrollReveal>

        <div className="space-y-2.5">
          {content.items.map(({ id, question, answer }, index) => {
            const isOpen = index === openIndex;
            const answerId = `faq-answer-${id ?? index}`;

            return (
              <ScrollReveal key={id ?? question} delay={index * 0.04}>
              <article
                className={`overflow-hidden rounded-lg border transition-colors ${
                  isOpen
                    ? "border-[#73583e] bg-[#73583e] text-white"
                    : "border-[#eee9e5] bg-white text-[#171411]"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-start text-xs font-semibold sm:min-h-12 sm:px-5 sm:text-sm"
                  >
                    <span>{question}</span>
                    <Plus
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-4 pb-4 text-[11px] leading-6 text-white/80 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:px-5 sm:text-xs ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
                    >
                      {answer}
                    </div>
                  </div>
                </div>
              </article>
              </ScrollReveal>
            );
          })}
          {content.items.length === 0 && (
            <p className="py-8 text-center text-sm text-[#8c8279]">
              {content.emptyState}
            </p>
          )}
        </div>

        <ScrollReveal className="mt-6 sm:mt-8">
        <aside
          className="flex flex-col items-start justify-between gap-5 rounded-xl border border-white/10 bg-[url('/shared/Container.svg')] bg-cover bg-center px-5 py-10 text-white sm:flex-row sm:items-center sm:px-7"
          dir={locale === "ar" ? "rtl" : "ltr"}
        >
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              {content.ctaTitle}
            </h3>
            <p className="mt-2 text-sm leading-5 text-white/70">
              {content.ctaDescription}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/15"
          >
            <svg
              width="14"
              height="13"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16.8807 0.139862C17.2946 -0.0109807 17.7431 -0.0405237 18.1732 0.0547053C18.6034 0.149934 18.9974 0.365978 19.3091 0.677445C19.6207 0.988912 19.8369 1.38286 19.9324 1.81299C20.0278 2.24311 19.9985 2.69154 19.8478 3.10558L14.7421 18.4084C14.6179 18.7845 14.3992 19.1224 14.1071 19.3897C13.815 19.6571 13.4591 19.8451 13.0735 19.9356C12.6889 20.0291 12.2865 20.0211 11.9059 19.9125C11.5253 19.8038 11.1794 19.5981 10.9021 19.3156L8.1621 16.5884L5.28496 18.077C5.17467 18.1342 5.05137 18.1616 4.92724 18.1566C4.8031 18.1516 4.68243 18.1143 4.57713 18.0483C4.47182 17.9824 4.38553 17.8902 4.32678 17.7807C4.26803 17.6712 4.23884 17.5483 4.2421 17.4241L4.36067 12.8756L14.425 5.56558C14.5199 5.49663 14.6003 5.40967 14.6616 5.30964C14.7229 5.20962 14.764 5.0985 14.7823 4.98263C14.8007 4.86675 14.7961 4.74839 14.7687 4.63431C14.7413 4.52022 14.6918 4.41265 14.6228 4.31772C14.5539 4.22279 14.4669 4.14237 14.3669 4.08106C14.2669 4.01974 14.1557 3.97872 14.0399 3.96035C13.924 3.94198 13.8056 3.94661 13.6915 3.97398C13.5775 4.00135 13.4699 4.05092 13.375 4.11986L3.14068 11.5541L0.669246 9.08272C0.402893 8.81629 0.206524 8.48816 0.0976079 8.12752C-0.0113082 7.76687 -0.0293936 7.3849 0.0449606 7.01558C0.119595 6.61197 0.300226 6.23548 0.568333 5.92469C0.83644 5.61391 1.18238 5.38002 1.57067 5.247H1.57639L16.8807 0.139862Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="white"
              />
            </svg>

            {content.ctaButton}
          </Link>
        </aside>
        </ScrollReveal>
      </div>
    </section>
  );
}
