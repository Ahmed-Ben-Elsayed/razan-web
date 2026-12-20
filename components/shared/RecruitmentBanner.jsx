import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ChevronLeft } from "lucide-react";
import { ScrollReveal } from "./ScrollMotion";

export async function RecruitmentBanner({ content = {} } = {}) {
  const t = await getTranslations("RecruitmentBanner");
  const locale = await getLocale();
  const isRtl = locale === "ar";

  return (
    <section className="mb-30 px-8 pb-10 pt-12 sm:px-13 sm:pt-16 lg:px-15 lg:pb-10 lg:pt-[88px]">
      <ScrollReveal className="w-full">
      <div className="relative mx-auto flex min-h-[420px] w-full max-w-7xl items-center justify-end overflow-hidden rounded-2xl px-5 py-8 sm:min-h-[340px] sm:px-7 sm:py-9 max-lg:flex-col max-lg:items-stretch max-lg:justify-start max-lg:gap-4 max-lg:py-8 lg:min-h-[298px] lg:overflow-visible lg:px-10 lg:py-12">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-l from-[#130c04] to-[#26221d]"
        />

        <div
          className={`relative z-10 flex w-[62%] flex-col items-start gap-5 text-start sm:gap-6 max-lg:w-full max-lg:items-center max-lg:gap-4 lg:w-full lg:gap-8 ${isRtl ? "pl-0 lg:pl-[35%]" : "pr-0 lg:pr-[35%]"}`}
          dir={isRtl ? "rtl" : "ltr"}
        >
          <div className="w-full  max-sm:text-center">
            <h2 className="text-lg font-bold leading-[1.45] text-white sm:text-xl lg:text-[28px] lg:leading-[1.5]">
              {content.title || t("title")}
            </h2>
            <p className="mt-3 text-xs leading-[1.7] text-[#dbeafe] sm:mt-4 sm:text-sm lg:text-[15px] max-sm:mx-auto max-sm:max-w-[300px]">
              {content.description || t("description")}
            </p>
          </div>
          <Link
            href="/contact"
          className={`inline-flex mx-auto lg:mx-0 mt-1 min-h-10 max-w-full items-center gap-2 whitespace-nowrap rounded-lg bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/15 sm:min-h-11 sm:text-[13px] lg:pe-6 ${isRtl ? "max-lg:self-start" : "max-lg:self-end"}`}
          >
            {content.cta || t("cta")}
            <ChevronLeft size={16} className="ltr:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className={`pointer-events-none  mt-30 md:mt-0  z-0 order-2 h-[190px] w-[48%] max-w-[270px] sm:h-[230px] sm:w-[38%] sm:max-w-[300px] ${isRtl ? "self-end lg:left-2" : "self-start lg:right-2"} md:absolute md:order-none md:bottom-auto md:top-[calc(50%-55px)] lg:h-[400px] lg:w-[34%] lg:max-w-[410px] lg:-translate-y-1/2`}>
          <Image
            src={content.image || "/shared/recruitment-team.png"}
            alt={content.imageAlt || t("imageAlt")}
            fill
            unoptimized={content.image?.startsWith("http") || false}
            sizes="(min-width: 1280px) 410px, (min-width: 1024px) 34vw, 38vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
