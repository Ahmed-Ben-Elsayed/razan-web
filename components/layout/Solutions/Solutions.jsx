import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Heart, House, KeyRound, Wrench } from "lucide-react";
import { ScrollReveal } from "../../shared/ScrollMotion";

const solutionImages = ["/hero/1.png", "/hero/2.png", "/hero/3.png", "/hero/4.png"];

export async function Solutions() {
  const t = await getTranslations("Solutions");
  const locale = await getLocale();
  const solutions = [
    { title: t("domesticTitle"), description: t("domesticDescription"), icon: House },
    { title: t("careTitle"), description: t("careDescription"), icon: Heart },
    { title: t("professionalTitle"), description: t("professionalDescription"), icon: Wrench },
    { title: t("drivingTitle"), description: t("drivingDescription"), icon: KeyRound },
  ];

  return (
    <section
      id="services"
      aria-labelledby="solutions-title"
      className="px-2  sm:px-6 lg:px-8"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto grid w-full max-w-7xl px-7 mb-30 items-center gap-10 lg:grid-cols-2 lg:gap-16" dir={locale === "ar" ? "ltr" : "rtl"}>
        <div className=" grid order-2 lg:order-1 grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-4" aria-label={t("cardsLabel")}>
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
            <ScrollReveal key={solution.title} delay={index * 0.08}>
            <article
              className={`h-full overflow-hidden rounded-lg border border-[#eee9e5] bg-white shadow-sm ${index % 2 === 0 ? "mt-2" : ""}`}
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <div className="relative h-50 sm:h-35">
                <Image
                  src={solutionImages[index]}
                  alt={solution.title}
                  fill
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 42vw, 45vw"
                  className="object-cover"
                />
                <span
                  className="absolute end-2 top-2 flex h-7 w-7 items-center justify-center rounded-md bg-white/70 text-[#73583e] shadow-sm"
                  aria-hidden="true"
                >
                  <Icon size={15} strokeWidth={1.8} />
                </span>
              </div>
              <div className="p-3   sm:p-4">
                <h3 className="text-xs font-bold text-[#171411] sm:text-sm">
                  {solution.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-[#687386] sm:text-xs">
                  {solution.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#73583e] hover:text-[#4b3828] sm:text-xs"
                >
                  {t("learnMore")}
                  <span aria-hidden="true" className="rtl:rotate-180  font-normal mt-0.5 text-[15px]">‹</span>
                </Link>
              </div>
            </article>
            </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="text-start order-1 lg:order-2">
        <div dir={locale === "ar" ? "rtl" : "ltr"}>
          <h2 id="solutions-title" className="text-2xl font-bold text-[#171411] sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-sm w-[80%] leading-7 text-[#687386] sm:text-base">
            {t("description")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-start gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
            >
              {t("primaryCta")}
              <span aria-hidden="true" className="rtl:rotate-180  font-normal mt-0.5 text-[19px]">‹</span>
            </Link>
            <Link
              href="#about"
              className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#73583e] hover:text-[#4b3828]"
            >
              {t("secondaryCta")}
              <span aria-hidden="true" className="rtl:rotate-180  font-normal mt-0.5 text-[18px]">‹</span>
            </Link>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
