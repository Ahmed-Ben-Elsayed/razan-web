import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { ContactContent } from "../../../../../components/layout/Contact/ContactContent";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { getPageMetadata } from "@/i18n/metadata";
import { GetContactData } from "@/apiServices/contact";

export async function generateMetadata() {
  return getPageMetadata("contact");
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = await getTranslations("ContactPage");
  const footerT = await getTranslations("Footer");
  const contact = await GetContactData({ locale });
  const getPhones = (group) =>
    Array.isArray(group?.phones)
      ? group.phones.map((item) => item.number).filter(Boolean)
      : [];
  const content = {
    directTitle: t("directTitle"),
    hoursTitle: t("hoursTitle"),
    contactGroups: [
      {
        title: footerT("customerServiceSection"),
        email: contact?.customerService?.email || "",
        phones: getPhones(contact?.customerService),
      },
      {
        title: footerT("salesSection"),
        email: contact?.sales?.email || "",
        phones: getPhones(contact?.sales),
      },
      {
        title: footerT("headquartersSection"),
        address:
          locale === "ar"
            ? contact?.headquarters?.addressAr
            : contact?.headquarters?.addressEn,
        phones: [],
      },
      {
        title: t("hoursTitle"),
        hours:
          locale === "ar" ? contact?.workingHoursAr : contact?.workingHoursEn,
        phones: [],
      },
    ],
    name: t("name"),
    namePlaceholder: t("namePlaceholder"),
    email: t("email"),
    phone: t("phone"),
    phoneCode: t("phoneCode"),
    phonePlaceholder: t("phonePlaceholder"),
    service: t("service"),
    servicePlaceholder: t("servicePlaceholder"),
    services: t.raw("services"),
    message: t("message"),
    messagePlaceholder: t("messagePlaceholder"),
    submit: t("submit"),
    sending: t("sending"),
    sent: t("sent"),
    sendError: t("sendError"),
    privacy: t("privacy"),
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
