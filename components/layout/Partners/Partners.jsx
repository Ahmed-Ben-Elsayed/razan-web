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
  {
    name: "German Solar Power",
    src: "/partners/german-solar.svg",
    height: 107,
  },
  { name: "SunBoost", src: "/partners/sunboost.svg", height: 64 },
];

function PartnerWordmark({ partner }) {
  if (partner.type === "jinko") {
    return (
      <span
        className="relative block h-[63px] w-[162px] max-w-full scale-[0.75] sm:scale-90 lg:scale-100"
        aria-hidden="true"
      >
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
        className={`absolute hidden md:flex z-20 inset-e-0 -bottom-11 ${locale === "en" ? "rotate-180" : ""}`}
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
        className={`absolute z-10 hidden md:flex opacity-75 inset-s-0 -bottom-11 ${locale === "en" ? "rotate-180" : ""}`}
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
          <header className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-start ">
              <h2 className="text-2xl font-bold leading-[1.5] text-[#171411] sm:text-3xl">
                {t("title")}
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#687386] sm:text-sm">
                {t("description")}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="none"
                className="me-2"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_35_15445)">
                  <path
                    d="M16.8871 0.139862C17.3011 -0.0109807 17.7495 -0.0405237 18.1797 0.0547053C18.6099 0.149934 19.0039 0.365978 19.3155 0.677445C19.6272 0.988912 19.8434 1.38286 19.9388 1.81299C20.0343 2.24311 20.0049 2.69154 19.8543 3.10558L14.7486 18.4084C14.6244 18.7845 14.4057 19.1224 14.1136 19.3897C13.8214 19.6571 13.4656 19.8451 13.08 19.9356C12.6954 20.0291 12.293 20.0211 11.9124 19.9125C11.5317 19.8038 11.1858 19.5981 10.9086 19.3156L8.16857 16.5884L5.29143 18.077C5.18114 18.1342 5.05784 18.1616 4.93371 18.1566C4.80957 18.1516 4.6889 18.1143 4.58359 18.0483C4.47829 17.9824 4.392 17.8902 4.33325 17.7807C4.2745 17.6712 4.24531 17.5483 4.24857 17.4241L4.36714 12.8756L14.4314 5.56558C14.5264 5.49663 14.6068 5.40967 14.6681 5.30964C14.7294 5.20962 14.7704 5.0985 14.7888 4.98263C14.8072 4.86675 14.8025 4.74839 14.7752 4.63431C14.7478 4.52022 14.6982 4.41265 14.6293 4.31772C14.5603 4.22279 14.4734 4.14237 14.3734 4.08106C14.2733 4.01974 14.1622 3.97872 14.0463 3.96035C13.9305 3.94198 13.8121 3.94661 13.698 3.97398C13.5839 4.00135 13.4764 4.05092 13.3814 4.11986L3.14714 11.5541L0.675716 9.08272C0.409363 8.81629 0.212994 8.48816 0.104078 8.12752C-0.0048385 7.76687 -0.0229239 7.3849 0.0514303 7.01558C0.126064 6.61197 0.306695 6.23548 0.574803 5.92469C0.84291 5.61391 1.18885 5.38002 1.57714 5.247H1.58286L16.8871 0.139862Z"
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_35_15445">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              {t("cta")}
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
