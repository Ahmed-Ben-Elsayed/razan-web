import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const missionImages = [
  "/services/figma/services-35-15892-imgRectangle4075.png",
  "/services/figma/services-35-15892-imgRectangle4077.png",
  "/hero/4.png",
];

const visionImages = [
  "/services/figma/services-35-15970-imgRectangle4078.png",
  "/services/figma/services-35-15964-imgRectangle4077.png",
  "/services/figma/services-35-15970-imgRectangle4077.png",
  "/services/figma/services-35-15970-imgRectangle4076.png",
];

function GalleryImage({ src, alt, className }) {
  return (
    <div className={`absolute overflow-hidden rounded-lg ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 25vw, 45vw"
        className="object-cover"
      />
    </div>
  );
}

function PrincipleCopy({ title, description, buttonLabel, locale }) {
  return (
    <div className="flex flex-col items-start text-start" dir={locale === "ar" ? "rtl" : "ltr"}>
      <h2 className="text-xl font-bold leading-8 text-[#171411] sm:text-2xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-[1.8] text-[#687386] sm:text-base">
        {description}
      </p>
      <Link
        href="/contact"
        className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
      >
        {buttonLabel}
        <span aria-hidden="true" className="text-base rotate-180 leading-none">‹</span>
      </Link>
    </div>
  );
}

export async function OfficeOverview({ content = {} } = {}) {
  const locale = await getLocale();
  const t = await getTranslations("AboutPage");

  return (
    <section
      id="office-story"
      aria-label={t("principlesLabel")}
      className="mb-10 px-4 py-8 sm:px-8 sm:py-12 lg:px-15 lg:py-14"
    >
      <div className="mx-auto max-w-6xl space-y-16 sm:space-y-20 lg:space-y-24">
        <div
          className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14"
          dir="ltr"
        >
          <ScrollReveal className="order-1 md:order-none">
            <PrincipleCopy
              title={content.missionTitle || t("missionTitle")}
              description={content.missionDescription || t("missionDescription")}
              buttonLabel={t("primaryCta")}
              locale={locale}
            />
          </ScrollReveal>
          <ScrollReveal className="relative order-2 mx-auto aspect-[523/476] w-full max-w-[500px] md:order-none">
            <GalleryImage
              src={content.missionImages?.[0] || missionImages[0]}
              alt={t("missionImageAlt")}
              className="left-0 top-0 h-[34.9%] w-[47.8%]"
            />
            <GalleryImage
              src={content.missionImages?.[1] || missionImages[1]}
              alt={t("missionImageAlt")}
              className="left-0 top-[38.2%] h-[61.8%] w-[47.8%]"
            />
            <GalleryImage
              src={content.missionImages?.[2] || missionImages[2]}
              alt={t("missionImageAlt")}
              className="right-0 top-[17.4%] h-[61.8%] w-[47.8%]"
            />
          </ScrollReveal>
        </div>

        <div
          className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14"
          dir="ltr"
        >
          <ScrollReveal className="relative order-2 mx-auto aspect-[523/534] w-full max-w-[500px] md:order-none">
            <GalleryImage
              src={content.visionImages?.[0] || visionImages[0]}
              alt={t("visionImageAlt")}
              className="right-0 top-0 h-[55%] w-[47.8%]"
            />
            <GalleryImage
              src={content.visionImages?.[1] || visionImages[1]}
              alt={t("visionImageAlt")}
              className="right-0 top-[60.9%] h-[31.1%] w-[47.8%]"
            />
            <GalleryImage
              src={content.visionImages?.[2] || visionImages[2]}
              alt={t("visionImageAlt")}
              className="left-0 top-[10.9%] h-[31.1%] w-[47.8%]"
            />
            <GalleryImage
              src={content.visionImages?.[3] || visionImages[3]}
              alt={t("visionImageAlt")}
              className="left-0 top-[44.9%] h-[55.1%] w-[47.8%]"
            />
          </ScrollReveal>
          <ScrollReveal className="order-1 md:order-none">
            <PrincipleCopy
              title={content.visionTitle || t("visionTitle")}
              description={content.visionDescription || t("visionDescription")}
              buttonLabel={t("primaryCta")}
              locale={locale}
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
