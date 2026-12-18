"use client";

import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import { ScrollReveal } from "./ScrollMotion";
import Candidates from "../layout/Services/Candidates/Candidates";

function CountryImage({ src, alt, className, ...props }) {
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      unoptimized
      className={className}
      {...props}
    />
  );
}

export function CountryDetails({
  countries = [],
  locale,
  content,
  selectedCountryId,
  showCandidates = true,
}) {
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const topLoader = useTopLoader();
  const pendingCountryId = useRef(null);
  const requestedCountrySlug = searchParams.get("country") || selectedCountryId;
  const requestedCountry = countries.find(
    (country) =>
      country.id === requestedCountrySlug ||
      country.slug === requestedCountrySlug,
  );
  const selectedCountry = requestedCountry || countries[0];

  function selectCountry(country) {
    const slug = country.slug || country.id;
    const params = new URLSearchParams(searchParams.toString());
    params.set("country", slug);
    if (country.id !== selectedCountry.id) {
      pendingCountryId.current = country.id;
      topLoader.start();
    } else if (pendingCountryId.current) {
      pendingCountryId.current = null;
      topLoader.done();
    }
    router.push(
      `${pathname}?${params.toString()}#country-${slug}`,
      { scroll: false },
    );
  }

  const handleCandidatesLoadingChange = useCallback((isLoading) => {
    if (
      isLoading ||
      pendingCountryId.current !== selectedCountry?.id
    ) {
      return;
    }

    pendingCountryId.current = null;
    topLoader.done();
  }, [selectedCountry?.id, topLoader]);

  useEffect(() => {
    if (
      showCandidates ||
      pendingCountryId.current !== selectedCountry?.id
    ) {
      return;
    }

    pendingCountryId.current = null;
    topLoader.done();
  }, [selectedCountry?.id, showCandidates, topLoader]);

  return (
    <section
      id="country-details"
      aria-labelledby="country-details-title"
      className="mb-20 scroll-mt-24 bg-[#fcf9f6] px-4 py-8 sm:px-8 sm:py-10 lg:px-15"
    >
      <div className="mx-auto max-w-7xl">
        {countries.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#687386]">
            {content.emptyState}
          </p>
        ) : (
          <>
            <ScrollReveal className="mb-8">
              <div
                  dir={locale==='ar' ? 'rtl' : 'ltr'}
                className="flex gap-5 overflow-x-auto overscroll-x-contain pb-2 sm:justify-start"
                role="group"
                aria-label={content.chooseCountry}
              >
                {countries.map((country) => {
                  const isSelected = selectedCountry.id === country.id;
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => selectCountry(country)}
                      aria-pressed={isSelected}
                      dir={locale === "ar" ? "rtl" : "ltr"}
                      className={`relative isolate inline-flex h-12 min-w-27 shrink-0 cursor-pointer items-center gap-2 rounded-full border py-1 ps-1 pe-3 text-sm transition-colors ${
                        isSelected
                          ? "border-[#dec9a7] font-semibold text-[#4d3826]"
                          : "border-[#eee8e1] bg-white text-[#64584d] hover:border-[#d4b06e]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="selected-country-indicator"
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-full bg-[#e5d4b5]"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                        />
                      )}
                      <CountryImage
                        src={country.flagUrl}
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                        className="size-10 rounded-full object-cover"
                      />
                      <span className="relative z-10 ms-2">{country.name}</span>
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedCountry.id}
                  id={`country-${selectedCountry.slug || selectedCountry.id}`}
                  dir={locale==='en' ? 'rtl' : 'ltr'}
                  className="grid items-center gap-7 lg:min-h-[354px] lg:grid-cols-[minmax(0,1fr)_minmax(17rem,1.6fr)_minmax(0,1fr)] lg:gap-8"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.22,
                    ease: "easeOut",
                  }}
                >
                  <div
                    className="text-start lg:col-start-3 lg:row-start-1"
                    dir={locale === "ar" ? "rtl" : "ltr"}
                  >
                    <h2
                      id="country-details-title"
                      className="text-lg font-bold leading-7 text-[#171411] sm:text-xl"
                    >
                      {selectedCountry.title || selectedCountry.name}
                    </h2>
                    {selectedCountry.description && (
                      <p className="mt-3 text-xs leading-6 text-[#687386] sm:text-sm">
                        {selectedCountry.description}
                      </p>
                    )}
                    {selectedCountry.recruitmentPrice !== null ? (
                      <p className="mt-3 font-semibold text-sm text-[#73583e]">
                        <span>{content.priceStartsFrom}</span>
                        <strong className="ms-1 font-semibold">
                          {new Intl.NumberFormat("en-US").format(
                            selectedCountry.recruitmentPrice,
                          )}
                        </strong>
                        <span className="ms-1">{content.currency}</span>
                      </p>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-2 items-center gap-3 sm:gap-4 lg:col-start-2 lg:row-start-1 lg:w-full lg:max-w-[474px] lg:gap-6 lg:justify-self-center">
                    {selectedCountry.gallery.map((image, index) => (
                      <div
                        key={`${selectedCountry.id}-gallery-${index}`}
                        className={`relative overflow-hidden rounded-lg ${
                          index === 0
                            ? "h-[220px] sm:h-[250px] lg:h-auto lg:aspect-[225/330]"
                            : "mt-6 h-[200px] sm:h-[230px] lg:mt-6 lg:h-auto lg:aspect-[225/330]"
                        }`}
                      >
                        <CountryImage
                          src={image}
                          alt={`${selectedCountry.name} ${index + 1}`}
                          fill
                          sizes="(min-width: 1024px) 225px, 45vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <div
                    className="lg:col-start-1 lg:row-start-1"
                    dir={locale === "ar" ? "rtl" : "ltr"}
                  >
                    <h3 className="mb-3 text-xs font-bold text-[#171411] sm:text-sm">
                      {content.jobsTitle}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {selectedCountry.jobs.map((job) => (
                        <li
                          key={job}
                          className="rounded-full bg-[#f1e6d4] px-2.5 py-1 text-[10px] text-[#73583e] sm:text-xs"
                        >
                          {job}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-col items-stretch gap-3">
                      <Link
                        href="/contact"
                        className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#73583e] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
                      >
                        {content.primaryCta}
                        <ChevronLeft size={15} aria-hidden="true"  className={`${locale==='en' ? 'rotate-180' : ''}`}/>
                      </Link>
                      <Link
                        href="#country-details"
                        className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1 text-xs font-semibold text-[#73583e] hover:text-[#4b3828]"
                      >
                        {content.secondaryCta}
                        <ChevronLeft size={15} aria-hidden="true" className={`${locale==='en' ? 'rotate-180' : ''}`} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </ScrollReveal>
          </>
        )}
      </div>
      {showCandidates && selectedCountry ? (
        <Candidates
          key={selectedCountry.id}
          countryId={selectedCountry.id}
          locale={locale}
          onLoadingChange={handleCandidatesLoadingChange}
        />
      ) : null}
    </section>
  );
}
