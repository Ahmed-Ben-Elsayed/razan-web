import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeroGallery } from "./HeroGallery";
import { ScrollReveal } from "../../shared/ScrollMotion";

export const Hero = async ({ homeContent = {} } = {}) => {
  const t = await getTranslations("Hero");

  return (
    <header
      id="home"
      className="relative overflow-hidden header isolate flex min-h-[calc(100svh-5rem)] flex-col mb-30 pt-8 text-center sm:pt-12 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 top-29 "
        style={{
          backgroundImage: "url('/hero/background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col  items-center px-4 sm:px-6">
        <ScrollReveal className="w-full">
        <h1 className="text-[clamp(1.75rem,5vw,3.75rem)] font-bold leading-tight text-[#171411]">
          <span className="block">{homeContent.titleStart || t("titleStart")}</span>
          <span className="mt-2 block text-[#73583e]">{homeContent.titleAccent || t("titleAccent")}</span>
        </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.15} className="w-full">
        <p className="mt-5  text-center text-sm leading-7 text-[#655d55] sm:mt-6 sm:text-base lg:text-lg">
          {homeContent.description || t("description")}
        </p>
        </ScrollReveal>
        <ScrollReveal delay={0.3} className="w-full">
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#73583e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#5f4833]"
          >
            {t("primaryCta")}
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#c9a56d] bg-white/90 px-6 text-sm font-semibold text-[#73583e] transition-colors hover:bg-white"
          >
            {t("secondaryCta")}
          </Link>
        </div>
        </ScrollReveal>
      </div>
      <HeroGallery
        label={t("galleryAlt")}
        images={homeContent.gallery}
      />
    </header>
  );
};
