import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const aboutLinks = [
  ["about", "/about"],
  ["blog", "/blog"],
  ["faq", "/faq"],
  ["office", "/about"],
  ["support", "/customer-service"],
  ["feedback", "/feedback"],
];

function FooterLink({ href, children }) {
  return (
    <Link href={href} className="text-xs leading-6 text-white/60 transition-colors hover:text-white sm:text-sm">
      {children}
    </Link>
  );
}

export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("Footer");
  const countries = t.raw("countries");

  return (
    <footer
      id="contact"
      aria-labelledby="footer-title"
      className="mt-auto overflow-hidden rounded-t-[36px] bg-[#171717] px-5 pt-10 text-white sm:px-8 sm:pt-12 lg:rounded-t-[44px] lg:px-10"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-7xl">
        <h2 id="footer-title" className="sr-only">{t("title")}</h2>

        <ScrollReveal className="w-full">
        <div className="grid grid-cols-2 gap-x-7 gap-y-9 sm:grid-cols-4 sm:gap-x-8 lg:gap-x-14">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("servicesTitle")}</h3>
            <div className="flex flex-col items-start gap-1.5">
              <FooterLink href="/services">{t("services.domestic")}</FooterLink>
              <FooterLink href="/services">{t("services.rental")}</FooterLink>
              <FooterLink href="/services">{t("services.transfer")}</FooterLink>
              <FooterLink href="/services">{t("services.professional")}</FooterLink>
              <div className="my-1.5 h-px w-full bg-white/10" />
              <FooterLink href="/services">{t("services.business")}</FooterLink>
              <FooterLink href="/services">{t("services.medical")}</FooterLink>
              <FooterLink href="/services">{t("services.sector")}</FooterLink>
              <FooterLink href="/services">{t("services.temporary")}</FooterLink>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("countriesTitle")}</h3>
            <div className="flex flex-col items-start gap-1.5">
              {countries.map((country) => (
                <FooterLink href="/countries" key={country}>{country}</FooterLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("aboutTitle")}</h3>
            <div className="flex flex-col items-start gap-1.5">
              {aboutLinks.map(([key, href], index) => (
                <span key={key} className="contents">
                  {index === 3 ? <span className="my-1.5 h-px w-full bg-white/10" /> : null}
                  <FooterLink href={href}>{t(`about.${key}`)}</FooterLink>
                </span>
              ))}
            </div>
          </div>

          <div className="text-start">
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("contactTitle")}</h3>
            <p className="mb-2 text-xs leading-6 text-white/60 sm:text-sm">{t("customerService")}</p>
            <div className="flex flex-col items-end gap-1.5" dir="ltr">
              <a href="mailto:Razan.sharaf@gmail.com" className="text-xs leading-6 text-white/60 transition-colors hover:text-white sm:text-sm">
                Razan.sharaf@gmail.com
              </a>
              <a href="tel:+966114107776" className="text-xs leading-6 text-white/60 transition-colors hover:text-white sm:text-sm">
                +966 11 410 7776
              </a>
            </div>
            <div className="my-3 h-px w-full bg-white/10" />
            <p className="text-xs leading-6 text-white/60 sm:text-sm">{t("mainAddressTitle")}</p>
            <p className="mt-1 inline-flex items-start gap-1.5 text-xs leading-6 text-white/60 sm:text-sm">
              <MapPin size={12} className="mt-1 shrink-0" aria-hidden="true" />
              {t("mainAddress")}
            </p>
          </div>
        </div>
        </ScrollReveal>

        <div aria-hidden="true" className="mb-4 overflow-hidden pt-8 sm:pt-10">
          <Image
            src="/shared/razan-wordmark.svg"
            alt=""
            width={1280}
            height={293}
            className="block h-auto w-full"
          />
        </div>

        <ScrollReveal className="w-full">
        <div className="flex flex-col gap-5 border-t border-white/10 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>

          <div className="flex items-center gap-2.5" dir="ltr" role="group" aria-label={t("socialLabel")}>
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
              <span key={index} className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80">
                <Icon size={13} aria-hidden="true" />
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="cursor-pointer">{t("privacy")}</span>
            <span className="cursor-pointer">{t("terms")}</span>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
