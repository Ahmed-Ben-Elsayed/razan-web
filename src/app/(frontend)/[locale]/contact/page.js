import { getLocale, getTranslations } from "next-intl/server";
import { sendContactMessage } from "@/app/actions/contactMessages";
import { Hero } from "../../../../../components/shared/Hero";
import { ContactContent } from "../../../../../components/layout/Contact/ContactContent";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { getPageMetadata } from "@/i18n/metadata";
import { GetContactData } from "@/apiServices/contact";
import { getPhoneCountries } from "../../../../../components/layout/Contact/phoneCountries";
import { GetServices } from "@/apiServices/services";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("contact");
}

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  const t = await getTranslations("ContactPage");
  const footerT = await getTranslations("Footer");
  const contact = await GetContactData({ locale });
  const cmsServices = await GetServices({ locale }).catch((error) => {
    console.error("Unable to load contact services.", error);
    return [];
  });
  const getQueryText = (value) =>
    typeof value === "string" ? value.trim().slice(0, 120) : "";
  const candidateName = getQueryText(params?.candidate);
  const candidateJob = getQueryText(params?.job);
  const requestedService = getQueryText(params?.service);
  const selectedService = cmsServices.some(
    (service) => service.title === requestedService,
  )
    ? requestedService
    : "";
  const initialMessage = candidateName
    ? t("candidateBookingMessage", {
        candidate: [candidateName, candidateJob].filter(Boolean).join(" - "),
      })
    : "";
  const phoneCountries = getPhoneCountries(locale);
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
    services: cmsServices.map((service) => service.title).filter(Boolean),
    selectedService,
    message: t("message"),
    messagePlaceholder: t("messagePlaceholder"),
    initialMessage,
    submit: t("submit"),
    sending: t("sending"),
    sent: t("sent"),
    sendError: t("sendError"),
    privacy: t("privacy"),
  };

  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="contact" />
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
      <ContactContent
        locale={locale}
        content={content}
        phoneCountries={phoneCountries}
        submitAction={sendContactMessage}
        serviceRequired={false}
        messageRequired
      />
      <Customers />
      <RecruitmentBanner />
    </main>
  );
}
