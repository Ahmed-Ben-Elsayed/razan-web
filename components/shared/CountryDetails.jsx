"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "./ScrollMotion";

const countries = [
  {
    key: "sudan",
    flag: "/flags/Flags.svg",
    images: [
      "/services/figma/services-35-15900-imgRectangle4075.png",
      "/services/figma/services-35-15900-imgRectangle4076.png",
    ],
  },
  {
    key: "pakistan",
    flag: "/flags/Flags-1.svg",
    images: [
      "/services/figma/services-35-15892-imgRectangle4075.png",
      "/services/figma/services-35-15892-imgRectangle4077.png",
    ],
  },
  {
    key: "bangladesh",
    flag: "/flags/Flags-2.svg",
    images: [
      "/services/figma/services-35-15964-imgRectangle4075.png",
      "/services/figma/services-35-15964-imgRectangle4076.png",
    ],
  },
  {
    key: "ethiopia",
    flag: "/flags/Flags-3.svg",
    images: [
      "/services/figma/services-35-15970-imgRectangle4075.png",
      "/services/figma/services-35-15970-imgRectangle4077.png",
    ],
  },
  {
    key: "kenya",
    flag: "/flags/Flags-4.svg",
    images: [
      "/services/figma/services-35-15964-imgRectangle4077.png",
      "/services/figma/services-35-15964-imgRectangle4076.png",
    ],
  },
  {
    key: "philippines",
    flag: "/flags/Flags-5.svg",
    images: [
      "/services/figma/services-35-15892-imgRectangle4078.png",
      "/services/figma/services-35-15892-imgRectangle4076.png",
    ],
  },
];

export function CountryDetails() {
  const [selectedKey, setSelectedKey] = useState("philippines");
  const t = useTranslations("CountryDetails");
  const nav = useTranslations("Nav");
  const shouldReduceMotion = useReducedMotion();
  const selected = countries.find((country) => country.key === selectedKey);

  useEffect(() => {
    const selectFromHash = () => {
      const key = window.location.hash.slice(1);
      if (countries.some((country) => country.key === key)) setSelectedKey(key);
    };

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  return (
    <section
      id="country-details"
      aria-labelledby="country-details-title"
      className="mb-20 bg-[#fcf9f6] px-4 py-8 sm:px-8 sm:py-10 lg:px-15"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-8">
          <div
            dir="ltr"
            className="flex gap-5 overflow-x-auto pb-2 sm:justify-end"
            role="group"
            aria-label={t("chooseCountry")}
          >
            {countries.map(({ key, flag }) => {
              const isSelected = selectedKey === key;
              return (
                <button
                  key={key}
                  id={key}
                  type="button"
                  onClick={() => setSelectedKey(key)}
                  aria-pressed={isSelected}
                  dir="rtl"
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
                  <Image
                    src={flag}
                    alt=""
                    aria-hidden="true"
                    width={30}
                    height={30}
                    className="size-10 rounded-full object-cover"
                  />
                  <span className="relative z-10 ms-2">{nav(`countriesList.${key}`)}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedKey}
            dir="ltr"
            className="grid items-center gap-7 lg:min-h-[354px] lg:grid-cols-[minmax(0,1fr)_minmax(17rem,1.6fr)_minmax(0,1fr)] lg:gap-8"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            <div className="text-start lg:col-start-3 lg:row-start-1" dir="auto">
              <h2
                id="country-details-title"
                className="text-lg font-bold leading-7 text-[#171411] sm:text-xl"
              >
                {t(`${selectedKey}.title`)}
              </h2>
              <p className="mt-3 text-xs leading-6 text-[#687386] sm:text-sm">
                {t(`${selectedKey}.description`)}
              </p>
            </div>

            <div className="grid grid-cols-2 items-center gap-3 sm:gap-4 lg:col-start-2 lg:row-start-1 lg:w-full lg:max-w-[474px] lg:gap-6 lg:justify-self-center">
              {selected.images.map((image, index) => (
                <div
                  key={image}
                  className={`relative overflow-hidden rounded-lg ${
                    index === 0
                      ? "h-[220px] sm:h-[250px] lg:h-auto lg:aspect-[225/330]"
                      : "mt-6 h-[200px] sm:h-[230px] lg:mt-6 lg:h-auto lg:aspect-[225/330]"
                  }`}
                >
                  <Image
                    src={image}
                    alt={t(`${selectedKey}.imageAlts.${index}`)}
                    fill
                    sizes="(min-width: 1024px) 225px, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="lg:col-start-1 lg:row-start-1" dir="rtl">
              <h3 className="mb-3 text-xs font-bold text-[#171411] sm:text-sm">
                {t("specialtiesTitle")}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {t.raw(`${selectedKey}.specialties`).map((specialty) => (
                  <li
                    key={specialty}
                    className="rounded-full bg-[#f1e6d4] px-2.5 py-1 text-[10px] text-[#73583e] sm:text-xs"
                  >
                    {specialty}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col items-stretch gap-3">
                <Link
                  href="#contact"
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#73583e] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
                >
                  {t("primaryCta")}
                  <ChevronLeft size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="#country-details"
                  className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1 text-xs font-semibold text-[#73583e] hover:text-[#4b3828]"
                >
                  {t("secondaryCta")}
                  <ChevronLeft size={15} className="" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
}
