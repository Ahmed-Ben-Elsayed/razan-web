"use client";

import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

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

function CountryCard({ country, content, locale }) {
  const countryHref = `/countries?country=${encodeURIComponent(country.slug)}#country-${encodeURIComponent(country.slug)}`;

  return (
    <article
      className="flex h-full min-h-[232px] items-center justify-between gap-3 overflow-hidden rounded-[14px] border border-[#f3f4f6] bg-white px-4 py-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]"
      dir={locale === "ar" ? "ltr" : "rtl"}
    >
      <CountryImage
        src={country.mapUrl}
        alt=""
        aria-hidden="true"
        width={country.mapWidth}
        height={country.mapHeight}
        className="h-auto max-h-[192px] w-auto max-w-[46%] shrink-0 object-contain"
      />
      <div
        className="flex min-w-0 flex-1 flex-col items-start gap-3 text-start"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <CountryImage
          src={country.flagUrl}
          alt=""
          aria-hidden="true"
          width={96}
          height={64}
          className="h-16 border border-gray-300 shadow w-24 rounded-md object-cover"
        />
        <div className="w-full">
          <h3 className="text-base font-bold leading-7 text-[#0a0f1c]">
            {country.name}
          </h3>
          <p className="text-xs font-medium leading-5 text-[#8c8c8c]">
            {country.workforce}
          </p>
          {country.recruitmentPrice !== null ? (
            <p className="mt-2 text-[12px] font-semibold leading-5 text-[#73583e]">
              <span>{content.priceStartsFrom}</span>
              <strong className="ms-1 font-semibold">
                {new Intl.NumberFormat("en-US").format(country.recruitmentPrice)}
              </strong>
              <span className="ms-1">{content.currency}</span>
            </p>
          ) : null}
          <Link
            href={countryHref}
            className="mt-1 inline-flex items-center gap-1 text-xs font-bold leading-6 text-[#6c5136] hover:text-[#4b3828]"
          >
            {content.browse}
            <ChevronLeft size={12} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Countries({ locale, content, countries = [] }) {
  return (
    <section
      id="countries"
      aria-labelledby="countries-title"
      className="mb-30 px-8 sm:px-13 lg:px-15"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center">
          <header>
            <h2
              id="countries-title"
              className="text-xl font-bold leading-[1.5] text-[#0a0a0a] sm:text-[30px]"
            >
              {content.title}
            </h2>
            <p className="mx-auto mt-3 max-w-[500px] text-xs text-[#4a5565] sm:text-[17px]">
              {content.description}
            </p>
          </header>
        </ScrollReveal>

        {countries.length > 0 ? (
          <div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
            dir={locale === "en" ? "ltr" : "rtl"}
          >
            {countries.map((country, index) => (
              <ScrollReveal key={country.id} delay={index * 0.06} className="h-full">
                <CountryCard
                  country={country}
                  content={content}
                  locale={locale}
                />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-[#687386]">
            {content.emptyState}
          </p>
        )}

        <ScrollReveal className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-1 rounded-md bg-[#73583e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#5f4833]"
          >
            {content.primaryCta}
            <ChevronLeft size={16} className="ltr:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            href="/countries"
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
