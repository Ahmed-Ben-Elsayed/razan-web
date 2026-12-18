import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  MapPin,
  Twitter,
  Youtube,
  AtSign,
} from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";
import {
  GetFooter,
  GetFooterCountries,
  GetFooterServices,
} from "../../../src/apiServices/footer";
import { GetContactData } from "../../../src/apiServices/contact";

const aboutLinks = [
  ["about", "/about"],
  ["blog", "/blog"],
  ["faq", "/faq"],
  ["office", "/about"],
  ["support", "/customer-service"],
  ["feedback", "/feedback"],
  ["review", "/review"],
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
  const [footer, contact, countryLinks, serviceLinks] = await Promise.all([
    GetFooter({ locale }),
    GetContactData({ locale }),
    GetFooterCountries({ locale }),
    GetFooterServices({ locale }),
  ]);

  if (!footer || footer.isPublished === false) return null;

  const getText = (arabic, english, fallback = "") =>
    locale === "ar" ? arabic || fallback : english || fallback;

  const contactGroups = [
    {
      title: t("customerServiceSection"),
      email: contact?.customerService?.email,
      phones: contact?.customerService?.phones,
    },
    {
      title: t("salesSection"),
      email: contact?.sales?.email,
      phones: contact?.sales?.phones,
    },
    {
      title: t("headquartersSection"),
      address: getText(
        contact?.headquarters?.addressAr,
        contact?.headquarters?.addressEn,
      ),
      hours: getText(contact?.workingHoursAr, contact?.workingHoursEn),
    },
  ].map((group) => ({
    ...group,
    phones: Array.isArray(group.phones)
      ? group.phones.map((item) => item.number).filter(Boolean)
      : [],
  })).filter((group) => group.email || group.phones.length || group.address || group.hours);
  const officeLinks = aboutLinks.map(([key, href]) => ({
    href,
    label: t(`about.${key}`),
  }));
  const socialIcons = {
    facebook: Facebook,
    twitter: Twitter,
    instagram: Instagram,
    linkedin: Linkedin,
    youtube: Youtube,
    whatsapp: MessageCircle,
    tiktok: AtSign,
    snapchat: AtSign,
  };
  const socialLinks = Array.isArray(footer?.socialLinks) ? footer.socialLinks : [];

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
        <div className="grid grid-cols-2 gap-x-7 gap-y-9 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-14">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("countriesTitle")}</h3>
            <div className="flex flex-col items-start gap-1.5">
              {countryLinks.map((country) => (
                <FooterLink href={country.href} key={`${country.href}-${country.label}`}>{country.label}</FooterLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("servicesTitle")}</h3>
            <div className="flex flex-col items-start gap-1.5">
              {serviceLinks.map((service) => (
                <FooterLink href={service.href} key={service.id}>{service.label}</FooterLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("aboutTitle")}</h3>
            <div className="flex flex-col items-start gap-1.5">
              {officeLinks.map((item, index) => (
                <span key={`${item.href}-${index}`} className="contents">
                  {index === 3 ? <span className="my-1.5 h-px w-full bg-white/10" /> : null}
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </span>
              ))}
            </div>
          </div>

          <div className="text-start">
            <h3 className="mb-3 text-sm font-semibold text-white sm:text-base">{t("contactTitle")}</h3>
            <div className="flex flex-col">
              {contactGroups.map((group, index) => (
                <div
                  key={group.title}
                  className={index > 0 ? "border-t border-white/10 py-3" : "pb-3"}
                >
                  <p className="mb-1.5 text-xs leading-6 text-white/60 sm:text-sm">
                    {group.title}
                  </p>
                  {group.email || group.phones.length ? (
                    <div className="flex flex-col items-start gap-1.5">
                      {group.email ? (
                        <a href={`mailto:${group.email}`} className="text-xs leading-6 text-white/60 transition-colors hover:text-white sm:text-sm">
                          {group.email}
                        </a>
                      ) : null}
                      {group.phones.map((phone) => (
                        <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="text-xs leading-6 text-white/60 transition-colors hover:text-white sm:text-sm">
                          {phone}
                        </a>
                      ))}
                    </div>
                  ) : null}
                  {group.address ? (
                    <p className="inline-flex items-start gap-1.5 text-xs leading-6 text-white/60 sm:text-sm">
                      <MapPin size={12} className="mt-1 shrink-0" aria-hidden="true" />
                      {group.address}
                    </p>
                  ) : null}
                  {group.hours ? (
                    <p className="mt-2 border-t border-white/10 pt-2 text-xs leading-6 text-white/60 sm:text-sm">
                      <span className="text-white/75">{t("workingHoursSection")} </span>
                      {group.hours}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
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
          <p>
            {getText(footer?.copyrightAr, footer?.copyrightEn)}
          </p>

          <div className="flex items-center gap-2.5" dir="ltr" role="group" aria-label={t("socialLabel")}>
            {socialLinks.map((item) => {
              const Icon = socialIcons[item.platform];
              if (!Icon || !item.url) return null;
              return (
                <a
                  key={`${item.platform}-${item.url}`}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-7 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20"
                  aria-label={item.platform}
                >
                  <Icon size={13} aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            {footer?.privacyPolicyAr || footer?.privacyPolicyEn ? (
              <Link href="/privacy-policy">{t("privacy")}</Link>
            ) : null}
            <Link href="/terms">{t("terms")}</Link>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
