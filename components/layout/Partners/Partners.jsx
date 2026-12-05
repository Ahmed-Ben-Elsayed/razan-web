import Image from "next/image";
import { Send } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const partners = [
  { name: "Jinko Solar", type: "jinko" },
  { name: "Alpha Solar", src: "/partners/alpha-solar.svg", height: 22 },
  { name: "Tanis Solar Inc.", src: "/partners/tanis-solar.svg", height: 82 },
  { name: "TrinaSolar", src: "/partners/trina-solar.svg", height: 38 },
  { name: "Alpha Solar", src: "/partners/alpha-solar-alt.svg", height: 22 },
  { name: "SolarCity", src: "/partners/solarcity.svg", height: 42 },
  { name: "German Solar Power", src: "/partners/german-solar.svg", height: 107 },
  { name: "SunBoost", src: "/partners/sunboost.svg", height: 64 },
];

function PartnerWordmark({ partner }) {
  if (partner.type === "jinko") {
    return (
      <span className="relative block h-[63px] w-[162px] max-w-full scale-[0.75] sm:scale-90 lg:scale-100" aria-hidden="true">
        <Image
          src="/partners/jinko-mark.svg"
          alt=""
          width={129}
          height={34}
          className="absolute left-0 top-[28px]"
        />
        <Image
          src="/partners/jinko-solar.svg"
          alt=""
          width={59}
          height={20}
          className="absolute left-[102px] top-[8px]"
        />
      </span>
    );
  }

  return (
    <Image
      src={partner.src}
      alt=""
      aria-hidden="true"
      width={162}
      height={partner.height}
      className="h-auto max-h-[70px] max-w-full object-contain"
    />
  );
}

function PartnerCard({ partner }) {
  return (
    <div
      className="flex h-[100px] w-[140px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#eee9e5] bg-white/70 px-2 sm:h-[110px] sm:w-[160px] lg:w-[175px]"
      role="listitem"
      aria-label={partner.name}
    >
      <PartnerWordmark partner={partner} />
    </div>
  );
}

export async function Partners() {
  const locale = await getLocale();
  const t = await getTranslations("Partners");

  return (
    <section
      className="mb-24 relative  sm:mb-30 "
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <svg
        width="268"
        height="327"
        viewBox="0 0 268 327"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute hidden md:flex z-20 inset-e-0 -bottom-11"
      >
        <rect width="268" height="327" fill="url(#paint0_linear_35_15660)" />
        <defs>
          <linearGradient
            id="paint0_linear_35_15660"
            x1="0"
            y1="163.5"
            x2="268"
            y2="163.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FDF9F6" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <svg
        width="268"
        height="327"
        viewBox="0 0 268 327"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute z-10 hidden md:flex opacity-75 inset-s-0 -bottom-11"
      >
        <rect width="268" height="327" fill="url(#paint0_linear_35_15659)" />
        <defs>
          <linearGradient
            id="paint0_linear_35_15659"
            x1="268"
            y1="163.5"
            x2="0"
            y2="163.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FDF9F6" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="mx-auto">
        <ScrollReveal className="mx-auto mb-7 flex w-full md:max-w-[91%] max-w-[88%] flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <header>
          <div className="text-start ">
            <h2 className="text-2xl font-bold leading-[1.5] text-[#171411] sm:text-3xl">
              {t("title")}
            </h2>
            <p className="mt-2 text-xs leading-6 text-[#687386] sm:text-sm">
              {t("description")}
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
          >
            {locale === "ar" ? <Send size={13} aria-hidden="true" /> : null}
            {t("cta")}
            {locale === "en" ? <Send size={13} aria-hidden="true" /> : null}
          </Link>
        </header>
        </ScrollReveal>

        <div className="space-y-3">
          {[0, 1].map((row) => (
            <div
              key={row}
              className="partners-marquee-viewport overflow-hidden"
              dir="ltr"
              role="list"
              aria-label={t("logosLabel")}
            >
              <div
                className={`partners-marquee-track flex w-max ${row === 0 ? "partners-marquee-left" : "partners-marquee-right"}`}
              >
                <div className="flex shrink-0 gap-3 mt-3 pe-3">
                    {partners.map((partner, index) => (
                    <PartnerCard
                      key={`${row}-primary-${index}`}
                        partner={partner}
                    />
                  ))}
                </div>
                <div
                  className="flex shrink-0 gap-3 mt-3 pe-3"
                  aria-hidden="true"
                >
                    {partners.map((partner, index) => (
                    <PartnerCard
                      key={`${row}-duplicate-${index}`}
                        partner={partner}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
