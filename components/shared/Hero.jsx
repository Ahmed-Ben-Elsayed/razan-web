import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "./ScrollMotion";

export async function Hero({
  image,
  imageClassName,
  title,
  description,
  primaryCta,
  secondaryCta,
  imageAlt,
  secondaryHref = "#countries",
  sectionId = "services-intro",
  imageWidth = 1296,
  imageHeight = 1454,
  showActions = true,
  breadcrumb,
  showBreadcrumb = true,
}) {
  const locale = await getLocale();
  const t = await getTranslations("ServicesIntro");
  const nav = await getTranslations("Nav");
  const breadcrumbKey = {
    "contact-intro": "contact",
    "feedback-intro": "feedback",
    "review-intro": "review",
    "customer-service-intro": "customerService",
    "faq-intro": "faq",
    "blog-intro": "blog",
    "about-intro": "about",
    "countries-intro": "countries",
    "services-intro": "services",
  }[sectionId];

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
      className="mb-20 px-4 lg:px-10 sm:px-6 pt-6 sm:mb-24  sm:pt-5"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-7xl sm:px-6 px-4 lg:px-5 ">
        {showBreadcrumb && (breadcrumb || breadcrumbKey) && (
          <nav aria-label={breadcrumb?.label || nav("breadcrumbLabel")} className="mb-5 flex items-center font-medium gap-2 px-1 text-sm text-[#69503c]">
            <Link href="/" className="hover:text-[#73583e]">{breadcrumb?.home || nav("home")}</Link>
            <span aria-hidden="true">›</span>
            <span className="font-semibold text-[#211b16]">{breadcrumb?.current || nav(breadcrumbKey)}</span>
          </nav>
        )}
        <ScrollReveal className="overflow-hidden rounded-2xl">
          <Image
            src={`${image ? image : '/services/services-workers.svg'}`}
            alt={imageAlt || t("imageAlt")}
            width={imageWidth}
            height={imageHeight}
            priority
            sizes="(min-width: 1280px) 1280px, calc(100vw - 2rem)"
            className={`block w-full  object-cover  max-h-90!`}
          />
        </ScrollReveal>

        <div className="mt-4 grid gap-4 sm:grid-cols-[1.2fr_auto] sm:items-end sm:gap-8">
          <ScrollReveal delay={0.12} className="text-start">
            <h1
              id={`${sectionId}-title`}
              className="text-xl font-bold leading-[1.5] text-[#171411] sm:text-2xl"
            >
              { title || t("title") }
            </h1>
            <p className="mt-1 max-w-3xl text-md leading-8 text-[#687386] sm:text-md">
              {description || t("description")}
            </p>
          </ScrollReveal>

          {showActions && <ScrollReveal
            delay={0.24}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href="/contact"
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
              href={secondaryHref}
              className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#73583e] transition-colors hover:text-[#4b3828]"
            >
              {secondaryCta || t("secondaryCta")}
              <ChevronLeft
                size={15}
                className="ltr:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </ScrollReveal>}
        </div>
      </div>
    </section>
  );
}
