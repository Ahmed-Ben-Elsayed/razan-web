"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  Filter,
  Search,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const articleImages = [
  "/blogs/photos/recruitment-interview.jpg",
  "/blogs/photos/recruitment-contract.jpg",
  "/blogs/photos/domestic-worker.jpg",
];

export function BlogPageContent({ locale, content, articles }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const categoryFilterRef = useRef(null);
  const categoryMenuRef = useRef(null);
  const isRtl = locale === "ar";
  const categoryOptions = [
    { id: "all", label: content.allCategories },
    ...content.categories,
  ];
  const activeCategoryLabel =
    categoryOptions.find(({ id }) => id === activeCategory)?.label ??
    content.allCategories;

  useEffect(() => {
    if (!isCategoryMenuOpen) return;

    function handlePointerDown(event) {
      if (!categoryFilterRef.current?.contains(event.target)) {
        setIsCategoryMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isCategoryMenuOpen]);

  const visibleArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(locale);
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "all" || article.category === activeCategory;
      const matchesQuery = `${article.title} ${article.description}`
        .toLocaleLowerCase(locale)
        .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, articles, locale, query]);

  const featuredArticle =
    visibleArticles.find((article) => articles.indexOf(article) === 2) ??
    visibleArticles[0];
  const showFeaturedArticle =
    activeCategory === "all" && query.trim().length === 0;

  function handleCategoryKeyDown(event) {
    const options = Array.from(
      categoryMenuRef.current?.querySelectorAll('[role="option"]') ?? [],
    );
    const currentIndex = options.indexOf(document.activeElement);

    if (event.key === "Escape") {
      event.preventDefault();
      setIsCategoryMenuOpen(false);
      categoryFilterRef.current?.querySelector("button")?.focus();
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex =
        currentIndex === -1
          ? 0
          : (currentIndex + direction + options.length) % options.length;
      options[nextIndex]?.focus();
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      options[event.key === "Home" ? 0 : options.length - 1]?.focus();
    }
  }

  function selectCategory(category) {
    setActiveCategory(category);
    setIsCategoryMenuOpen(false);
    categoryFilterRef.current?.querySelector("button")?.focus();
  }

  return (
    <section
      id="blog-articles"
      aria-labelledby="blog-articles-title"
      className="mb-24 bg-[#fcfaf8] px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="blog-articles-title" className="sr-only">
          {content.articlesTitle}
        </h2>

        <ScrollReveal className="mx-auto max-w-[420px]">
        <div className="mx-auto flex max-w-[420px] flex-col gap-2.5 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">{content.searchLabel}</span>
            <Search
              size={16}
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#8a8177] ${
                isRtl ? "right-3" : "left-3"
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={content.searchPlaceholder}
              className={`h-10 w-full rounded-lg border border-[#eee9e5] bg-white text-xs text-[#171411] outline-none transition focus:border-[#d4b06e] ${
                isRtl ? "pr-9 pl-3" : "pl-9 pr-3"
              }`}
            />
          </label>

          <div ref={categoryFilterRef} className="relative shrink-0">
            <button
              type="button"
              aria-label={content.categoryLabel}
              aria-haspopup="listbox"
              aria-expanded={isCategoryMenuOpen}
              onClick={() => setIsCategoryMenuOpen((isOpen) => !isOpen)}
              onKeyDown={(event) => {
                if (event.key === "Escape" && isCategoryMenuOpen) {
                  event.preventDefault();
                  setIsCategoryMenuOpen(false);
                  return;
                }

                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setIsCategoryMenuOpen(true);
                  requestAnimationFrame(() =>
                    categoryMenuRef.current
                      ?.querySelector('[aria-selected="true"]')
                      ?.focus(),
                  );
                }
              }}
              className="flex h-10 min-w-24 cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#eee9e5] bg-white px-3 text-xs font-semibold text-[#514a43] transition-colors hover:border-[#d4b06e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b06e]"
            >
              <Filter size={13} aria-hidden="true" className="shrink-0 text-[#73583e]" />
              <span>{activeCategoryLabel}</span>
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={`shrink-0 text-[#8a8177] transition-transform ${
                  isCategoryMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isCategoryMenuOpen ? (
              <div
                ref={categoryMenuRef}
                role="listbox"
                aria-label={content.categoryLabel}
                onKeyDown={handleCategoryKeyDown}
                className={`absolute top-full z-30 mt-2 min-w-48 rounded-xl border border-[#eee9e5] bg-white p-1.5 shadow-[0_8px_24px_rgba(30,24,18,0.14)] ${
                  isRtl ? "right-0" : "left-0"
                }`}
              >
                {categoryOptions.map(({ id, label }) => {
                  const isSelected = activeCategory === id;

                  return (
                    <button
                      key={id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => selectCategory(id)}
                      className={`flex min-h-9 w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-3 text-start text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#d4b06e] ${
                        isSelected
                          ? "bg-[#f7f1e7] font-semibold text-[#73583e]"
                          : "text-[#514a43] hover:bg-[#faf8f3]"
                      }`}
                    >
                      <span>{label}</span>
                      {isSelected ? (
                        <Check size={14} aria-hidden="true" className="shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
        </ScrollReveal>

        {featuredArticle ? (
          <div className="mt-6 space-y-5">
            {showFeaturedArticle ? (
              <ScrollReveal delay={0.05}>
              <article className="grid overflow-hidden rounded-xl border border-[#eee9e5] bg-white p-3 shadow-[0_2px_4px_rgba(30,24,18,0.08)] sm:min-h-[287px] sm:grid-cols-[34%_minmax(0,1fr)] sm:gap-5 sm:p-4">
                <div className="relative aspect-[1.25] overflow-hidden rounded-lg sm:aspect-auto sm:min-h-[255px]">
                  <Image
                    src={articleImages[articles.indexOf(featuredArticle)]}
                    alt={featuredArticle.imageAlt}
                    fill
                    sizes="(min-width: 640px) 30vw, 92vw"
                    className="object-cover"
                  />
                  <span className="absolute right-2 top-2 z-10 rounded-sm bg-[#73583e]/80 px-2.5 py-1 text-xs font-semibold text-white">
                    {featuredArticle.categoryLabel}
                  </span>
                </div>
                <div className="flex flex-col justify-center py-3 text-start sm:px-2">
                  <span className="mb-3 w-fit rounded-full bg-[#b3945b] px-4 py-2 text-xs font-semibold  text-white">
                    {content.featuredLabel}
                  </span>
                  <h3 className="text-base font-bold leading-7 text-[#171411] sm:text-xl sm:leading-8">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#687386] sm:text-sm sm:leading-7">
                    {featuredArticle.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs font-semibold text-[black] sm:text-sm">
                    <time
                      dateTime={featuredArticle.dateTime}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <CalendarDays className="text-[#73583e]" size={15} aria-hidden="true" />
                      {featuredArticle.date}
                    </time>
                    <Link
                      href="/blog/test"
                      aria-label={`${content.readMore}: ${featuredArticle.title}`}
                      className="inline-flex shrink-0 items-center gap-1 text-[#73583e] hover:text-[#4b3828]"
                    >
                      {content.readMore}
                      <ChevronLeft
                        size={13}
                        className="ltr:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
              </ScrollReveal>
            ) : null}

            {visibleArticles.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleArticles.map((article, index) => {
                  const imageIndex = articles.indexOf(article);

                  return (
                    <ScrollReveal
                      key={article.dateTime + article.title}
                      delay={index * 0.08}
                      className="h-full"
                    >
                    <article
                      className="flex h-full flex-col rounded-xl border border-[#eee9e5] bg-white p-3 shadow-[0_2px_4px_rgba(30,24,18,0.08)]"
                    >
                      <div className="relative aspect-[1.25] overflow-hidden rounded-lg">
                        <Image
                          src={articleImages[imageIndex]}
                          alt={article.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                          className="object-cover"
                        />
                        <span
                          className={`absolute top-2 rounded-sm bg-[#73583e] px-2.5 py-1 text-xs font-semibold text-white ${
                            isRtl ? "left-2" : "right-2"
                          }`}
                        >
                          {article.categoryLabel}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col pt-3 text-start">
                        <h3 className="text-sm font-semibold leading-6 text-[#171411]">
                          {article.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-xs leading-5 text-[#737373]">
                          {article.description}
                        </p>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-[11px] font-semibold text-[black]">
                          <time
                            dateTime={article.dateTime}
                            className="inline-flex items-center gap-1 whitespace-nowrap"
                          >
                            <CalendarDays className="text-[#73583e]" size={13} aria-hidden="true" />
                            {article.date}
                          </time>
                          <Link
                            href="/blog/test"
                            aria-label={`${content.readMore}: ${article.title}`}
                            className="inline-flex text-[#73583e] shrink-0 items-center gap-1 hover:text-[#4b3828]"
                          >
                            {content.readMore}
                            <ChevronLeft
                              size={13}
                              className="ltr:rotate-180"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                    </ScrollReveal>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : (
          <ScrollReveal>
          <p className="mt-8 rounded-lg border border-[#eee9e5] bg-white px-4 py-8 text-center text-sm text-[#687386]">
            {content.emptyState}
          </p>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
