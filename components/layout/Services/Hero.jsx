import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

export async function Hero({
  image,
  title,
  description,
  primaryCta,
  secondaryCta,
}) {
  const locale = await getLocale();
  const t = await getTranslations("ServicesIntro");

  return (
    <section
      id="services-intro"
      aria-labelledby="services-intro-title"
      className="mb-20 px-4 lg:px-10 sm:px-6 pt-6 sm:mb-24  sm:pt-5 "
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-7xl sm:px-6 px-4 lg:px-5 ">
        <ScrollReveal className="overflow-hidden rounded-2xl">
          <Image
            src={`${image ? image : '/services/services-workers.svg'}`}
            alt={t("imageAlt")}
            width={1296}
            height={1454}
            priority
            sizes="(min-width: 1280px) 1280px, calc(100vw - 2rem)"
            className="block h-auto w-full"
          />
        </ScrollReveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-[1.2fr_auto] sm:items-end sm:gap-8">
          <ScrollReveal delay={0.12} className="text-start">
            <h1
              id="services-intro-title"
              className="text-xl font-bold leading-[1.5] text-[#171411] sm:text-2xl"
            >
              { title || t("title") }
            </h1>
            <p className="mt-2 max-w-3xl text-md leading-8 text-[#687386] sm:text-md">
              {description || t("description")}
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.24}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href="#contact"
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
            >
              {primaryCta || t("primaryCta")}
              <ChevronLeft
                size={15}
                className="ltr:rotate-180"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#countries"
              className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#73583e] transition-colors hover:text-[#4b3828]"
            >
              {secondaryCta || t("secondaryCta")}
              <ChevronLeft
                size={15}
                className="ltr:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
