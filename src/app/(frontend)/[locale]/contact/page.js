import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { ContactContent } from "../../../../../components/layout/Contact/ContactContent";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { getPageMetadata } from "@/i18n/metadata";

export async function generateMetadata() {
  return getPageMetadata("contact");
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = await getTranslations("ContactPage");
  const content = {
    directTitle: t("directTitle"),
    phoneTitle: t("phoneTitle"),
    emailTitle: t("emailTitle"),
    locationTitle: t("locationTitle"),
    location: t("location"),
    hoursTitle: t("hoursTitle"),
    hours: t("hours"),
    name: t("name"),
    namePlaceholder: t("namePlaceholder"),
    email: t("email"),
    phone: t("phone"),
    phonePlaceholder: t("phonePlaceholder"),
    service: t("service"),
    servicePlaceholder: t("servicePlaceholder"),
    services: t.raw("services"),
    message: t("message"),
    messagePlaceholder: t("messagePlaceholder"),
    submit: t("submit"),
    privacy: t("privacy"),
    notSent: t("notSent"),
  };

  return (
    <main className="flex-1">
      <Hero
        sectionId="contact-intro"
        image="/about/about.svg"
        imageWidth={1296}
        imageHeight={454}
        imageAlt={t("imageAlt")}
        title={t("title")}
        description={t("description")}
        showActions={false}
      />
      <ContactContent locale={locale} content={content} />
      <Customers />
      <RecruitmentBanner />
    </main>
  );
}
