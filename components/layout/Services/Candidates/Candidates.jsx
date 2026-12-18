"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WorkerCard from "./WorkerCard";
import RangeFilter from "./RangeFilter";
import { usePathname } from "@/i18n/navigation";

const EMPTY_PAGINATION = {
  page: 1,
  totalPages: 0,
  totalDocs: 0,
  hasPrevPage: false,
  hasNextPage: false,
};

const RELIGION_OPTIONS = [
  { value: "", ar: "الكل", en: "All" },
  { value: "muslim", ar: "مسلم", en: "Muslim" },
  { value: "christian", ar: "مسيحي", en: "Christian" },
  { value: "other", ar: "أخرى", en: "Other" },
];

function CandidateCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="grid animate-pulse gap-4 rounded-xl border border-[#eee9e5] bg-white p-3 shadow-[0_2px_5px_rgba(23,20,17,0.08)] sm:grid-cols-[140px_minmax(0,1fr)] lg:grid-cols-[minmax(190px,227px)_minmax(0,1fr)] lg:gap-6"
      dir="ltr"
    >
      <div className="aspect-[3/4] rounded-md bg-[#eee9e5]" />
      <div className="flex min-w-0 flex-col justify-between py-1">
        <div>
          <div className="flex items-start justify-between gap-3">
            <span className="h-4 w-28 rounded bg-[#eee9e5]" />
            <span className="h-3 w-20 rounded bg-[#f3f0ed]" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="size-9 shrink-0 rounded-lg bg-[#f3f0ed]" />
                <span className="flex-1">
                  <span className="block h-2.5 w-14 rounded bg-[#f3f0ed]" />
                  <span className="mt-1.5 block h-3 w-20 rounded bg-[#eee9e5]" />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 border-t border-[#f1eeea] pt-3">
          <div className="flex items-center justify-between gap-3">
            <span className="h-4 w-24 rounded bg-[#eee9e5]" />
            <span className="h-9 w-24 rounded-md bg-[#f3f0ed]" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#f1eeea] pt-3">
            <span className="h-4 w-28 rounded bg-[#eee9e5]" />
            <span className="h-4 w-24 rounded bg-[#f3f0ed]" />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Candidates({
  slug,
  countryId,
  locale = "ar",
  initialCandidates = [],
  initialPagination = EMPTY_PAGINATION,
  filterOptions = { professions: [], nationalities: [] },
  onLoadingChange,
}) {
  const english = locale === "en";
  const shouldReduceMotion = useReducedMotion();
  const hasMountedRef = useRef(false);
  const initialHasCandidates =
    initialCandidates.length > 0 ||
    initialPagination.totalDocs > 0 ||
    Object.values(filterOptions).some(
      (options) => Array.isArray(options) && options.length > 0,
    );
  const [candidates, setCandidates] = useState(initialCandidates);
  const [pagination, setPagination] = useState(initialPagination);
  const [availableFilterOptions, setAvailableFilterOptions] =
    useState(filterOptions);
  const [hasCandidates, setHasCandidates] = useState(initialHasCandidates);
  const [page, setPage] = useState(initialPagination.page || 1);
  const [loading, setLoading] = useState(
    Boolean(countryId) && !initialHasCandidates,
  );
  const [loadError, setLoadError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);
  const [profession, setProfession] = useState("");
  const [nationality, setNationality] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [religion, setReligion] = useState("");
  const [professionSearch, setProfessionSearch] = useState("");
  const [nationalitySearch, setNationalitySearch] = useState("");
  const [serviceSearch, setServiceSearch] = useState("");
  const [ageRange, setAgeRange] = useState([20, 70]);
  const [experienceRange, setExperienceRange] = useState([0, 20]);
  const [collapsed, setCollapsed] = useState({});

  useEffect(() => {
    onLoadingChange?.(loading);
  }, [loading, onLoadingChange]);

  useEffect(() => {
    if (!slug && !countryId) return undefined;
    if (slug && !hasMountedRef.current) {
      hasMountedRef.current = true;
      return undefined;
    }
    hasMountedRef.current = true;

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      setLoading(true);
      setLoadError(false);

      const params = new URLSearchParams({
        ...(slug ? { slug } : { countryId }),
        locale,
        page: String(page),
        profession,
        professionSearch,
        nationality,
        serviceId,
        religion,
        minAge: String(ageRange[0]),
        maxAge: String(ageRange[1]),
        minExperience: String(experienceRange[0]),
        maxExperience: String(experienceRange[1]),
      });

      try {
        const response = await fetch(`/api/candidate-list?${params}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Candidate search failed with status ${response.status}.`);
        }

        const result = await response.json();
        if (!Array.isArray(result.docs) || typeof result.totalDocs !== "number") {
          throw new Error("Candidate search returned an invalid response.");
        }

        setCandidates(result.docs);
        setPagination(result);
        if (result.filterOptions) {
          setAvailableFilterOptions(result.filterOptions);
          setHasCandidates(
            result.totalDocs > 0 ||
              Object.values(result.filterOptions).some(
                (options) => Array.isArray(options) && options.length > 0,
              ),
          );
        }
        setPage(result.page || 1);
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error("Unable to search candidates.", error);
        setLoadError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [
    slug,
    countryId,
    locale,
    page,
    profession,
    professionSearch,
    nationality,
    serviceId,
    nationalitySearch,
    religion,
    ageRange,
    experienceRange,
    reloadToken,
  ]);

  const professionOptions = useMemo(
    () => [
      { value: "", label: english ? "All" : "الكل" },
      ...(availableFilterOptions.professions || []).map((value) => ({ value, label: value })),
    ],
    [english, availableFilterOptions.professions],
  );
  const nationalityOptions = useMemo(
    () => [
      { value: "", label: english ? "All" : "الكل" },
      ...(availableFilterOptions.nationalities || []),
    ],
    [english, availableFilterOptions.nationalities],
  );
  const serviceOptions = useMemo(
    () => [
      { value: "", label: english ? "All" : "الكل" },
      ...(availableFilterOptions.services || []),
    ],
    [english, availableFilterOptions.services],
  );

  const updateFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const resetFilters = () => {
    setProfession("");
    setNationality("");
    setServiceId("");
    setReligion("");
    setProfessionSearch("");
    setNationalitySearch("");
    setServiceSearch("");
    setAgeRange([20, 70]);
    setExperienceRange([0, 20]);
    setPage(1);
  };

  const filters = [
    {
      key: "profession",
      title: english ? "Profession" : "المهنة",
      value: profession,
      setValue: setProfession,
      search: professionSearch,
      setSearch: setProfessionSearch,
      options: professionOptions,
    },
    ...(countryId
      ? [{
          key: "service",
          title: english ? "Service" : "الخدمة",
          value: serviceId,
          setValue: setServiceId,
          search: serviceSearch,
          setSearch: setServiceSearch,
          options: serviceOptions,
        }]
      : [{
      key: "nationality",
      title: english ? "Nationality" : "الجنسية",
      value: nationality,
      setValue: setNationality,
      search: nationalitySearch,
      setSearch: setNationalitySearch,
      options: nationalityOptions,
      }]),
  ];
  const path = usePathname();
  if (!hasCandidates && !loading && !loadError) return null;

  return (
    <section
      className={`mb-24 px-4 sm:px-6 ${countryId ? "mt-10" : ""} ${path.includes("services") ? "lg:px-16" : "lg:px-0"}`}
      dir={english ? "ltr" : "rtl"}
    >
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
        <main className={`order-2 ${english ? "lg:order-1" : "lg:order-2"}`}>
          <header className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#171411]">
                {english ? "Candidate list" : "قائمة المرشحين"}
              </h1>
              <p className="mt-1 text-sm text-[#687386]">
                {english
                  ? "Browse qualified workers and choose the right fit"
                  : "تصفح الكوادر المؤهلة واختر الأنسب لاحتياجك"}
              </p>
            </div>
            <span className="text-sm text-[#687386]" aria-live="polite">
              {pagination.totalDocs} {english ? "results" : "نتائج"}
            </span>
          </header>

          {loadError && (
            <div
              className="mb-3 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
              role="alert"
            >
              <span>
                {english
                  ? "Could not load candidates. Please try again."
                  : "تعذر تحميل المرشحين. حاول مرة أخرى."}
              </span>
              <button
                type="button"
                onClick={() => setReloadToken((token) => token + 1)}
                className="shrink-0 font-semibold underline"
              >
                {english ? "Retry" : "إعادة المحاولة"}
              </button>
            </div>
          )}

          <div className="space-y-3" aria-busy={loading}>
            {loading ? (
              <>
                <p className="sr-only" role="status">
                  {english ? "Updating results..." : "جارٍ تحديث النتائج..."}
                </p>
                {Array.from(
                  {
                    length: Math.max(
                      candidates.length,
                      pagination.limit || 2,
                    ),
                  },
                  (_, index) => (
                    <CandidateCardSkeleton key={`candidate-skeleton-${index}`} />
                  ),
                )}
              </>
            ) : (
              <AnimatePresence initial={false} mode="popLayout">
                {candidates.length ? (
                  candidates.map((worker) => (
                    <WorkerCard
                      key={worker.id}
                      worker={worker}
                      locale={locale}
                    />
                  ))
                ) : (
                  <motion.p
                    key="no-results"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.18,
                      ease: "easeOut",
                    }}
                    className="rounded-lg border border-[#eee9e5] bg-white p-6 text-center text-sm text-[#687386]"
                  >
                    {english
                      ? "No workers match these filters."
                      : "لا يوجد مرشحون بهذه المواصفات."}
                  </motion.p>
                )}
              </AnimatePresence>
            )}
          </div>

          {pagination.totalPages > 1 && (
            <nav
              className="mt-7 flex items-center justify-center gap-2"
              aria-label={english ? "Candidate pages" : "صفحات المرشحين"}
              dir={english ? "ltr" : "rtl"}
            >
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={!pagination.hasPrevPage || loading}
                aria-label={english ? "Previous page" : "الصفحة السابقة"}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#73583e] text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
              </button>
              {Array.from({ length: pagination.totalPages }, (_, index) => {
                const pageNumber = index + 1;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    disabled={loading}
                    aria-current={
                      pagination.page === pageNumber ? "page" : undefined
                    }
                    className={`size-8 cursor-pointer rounded-full text-xs disabled:cursor-not-allowed ${
                      pagination.page === pageNumber
                        ? "bg-[#dcbc7f] font-bold text-[#33271c]"
                        : "text-[#8c8279] hover:bg-white"
                    }`}
                  >
                    {new Intl.NumberFormat(locale).format(pageNumber)}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() =>
                  setPage((current) =>
                    Math.min(pagination.totalPages, current + 1),
                  )
                }
                disabled={!pagination.hasNextPage || loading}
                aria-label={english ? "Next page" : "الصفحة التالية"}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#dcbc7f] text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight size={16} className="rtl:rotate-180" aria-hidden="true" />
              </button>
            </nav>
          )}
        </main>

        <motion.aside
          initial={
            shouldReduceMotion ? false : { opacity: 0, x: english ? 16 : -16 }
          }
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.24,
            ease: "easeOut",
          }}
          className={`order-1 h-fit rounded-xl border border-[#eee9e5] bg-white px-3 py-4 text-[#765a3e] ${english ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-black">
              {english ? "Filter results" : "تصفية النتائج"}
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer text-xs font-medium underline"
            >
              {english ? "Clear filters" : "إعادة تعيين"}
            </button>
          </div>

          {filters.map((filter) => {
            const isCollapsed = Boolean(collapsed[filter.key]);
            const availableOptions = filter.options.filter(
              (option) =>
                option.value === "" ||
                option.label
                  .toLowerCase()
                  .includes(filter.search.toLowerCase()),
            );

            return (
              <fieldset
                key={filter.key}
                className="mt-3 border-b border-[#eee5da] pb-3"
              >
                <legend className="w-full">
                  <button
                    type="button"
                    aria-expanded={!isCollapsed}
                    onClick={() =>
                      setCollapsed((state) => ({
                        ...state,
                        [filter.key]: !state[filter.key],
                      }))
                    }
                    className="flex w-full items-center justify-between py-1 text-sm font-semibold"
                  >
                    <span>{filter.title}</span>
                    <ChevronUp
                      size={14}
                      className={`text-[#d2ad6c] transition-transform ${isCollapsed ? "rotate-180" : ""}`}
                    />
                  </button>
                </legend>
                <AnimatePresence initial={false}>
                  {!isCollapsed && (
                    <motion.div
                      key="filter-options"
                      initial={
                        shouldReduceMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.18,
                        ease: "easeOut",
                      }}
                      className="overflow-hidden"
                    >
                      <input
                        value={filter.search}
                        onChange={(event) =>
                          updateFilter(filter.setSearch, event.target.value)
                        }
                        placeholder={
                          english
                            ? `Search ${filter.title.toLowerCase()}...`
                            : `ابحث عن ${filter.title}...`
                        }
                        className="mt-2 h-8 w-full rounded-md border border-[#eee5da] bg-[#fbf8f3] px-2 text-start text-[11px] outline-none placeholder:text-[#756c62] focus:border-[#c9a364]"
                      />
                      {availableOptions.map((option) => (
                        <label
                          key={option.value || "all"}
                          className={`mt-3 flex cursor-pointer items-center justify-between text-xs text-[#81796f] ${filter.value === option.value ? "font-semibold text-[#765a3e]" : ""}`}
                        >
                          <span>{option.label}</span>
                          <input
                            type="radio"
                            name={filter.key}
                            checked={filter.value === option.value}
                            onChange={() =>
                              updateFilter(filter.setValue, option.value)
                            }
                            className="size-3 cursor-pointer accent-[#765a3e]"
                          />
                        </label>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </fieldset>
            );
          })}

          <RangeFilter
            title={english ? "Experience" : "الخبرة"}
            min={0}
            max={20}
            value={experienceRange}
            onChange={(value) => updateFilter(setExperienceRange, value)}
            unit={english ? "years" : "سنة"}
          />

          <fieldset className="border-b border-[#eee5da] py-3">
            <legend className="w-full">
              <button
                type="button"
                aria-expanded={!collapsed.religion}
                onClick={() =>
                  setCollapsed((state) => ({
                    ...state,
                    religion: !state.religion,
                  }))
                }
                className="flex w-full items-center justify-between py-1 text-sm font-semibold"
              >
                <span>{english ? "Religion" : "الديانة"}</span>
                <ChevronUp
                  size={14}
                  className={`text-[#d2ad6c] transition-transform ${collapsed.religion ? "rotate-180" : ""}`}
                />
              </button>
            </legend>
            <AnimatePresence initial={false}>
              {!collapsed.religion && (
                <motion.div
                  key="religion-options"
                  initial={
                    shouldReduceMotion ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { height: 0, opacity: 0 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.18,
                    ease: "easeOut",
                  }}
                  className="mt-2 grid grid-cols-4 gap-1 overflow-hidden"
                >
                  {RELIGION_OPTIONS.map((option) => (
                    <button
                      type="button"
                      key={option.value || "all"}
                      onClick={() => updateFilter(setReligion, option.value)}
                      className={`cursor-pointer rounded-md border px-1 py-1.5 text-[11px] ${religion === option.value ? "border-[#d8c39f] bg-[#b69c67] text-white" : "border-[#dfc9a6] bg-white"}`}
                    >
                      {english ? option.en : option.ar}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </fieldset>

          <RangeFilter
            title={english ? "Age" : "العمر"}
            min={20}
            max={70}
            value={ageRange}
            onChange={(value) => updateFilter(setAgeRange, value)}
            unit={english ? "years" : "سنة"}
          />
        </motion.aside>
      </div>
    </section>
  );
}
