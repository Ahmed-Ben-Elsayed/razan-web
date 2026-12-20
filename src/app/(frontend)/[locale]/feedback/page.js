import { getLocale, getTranslations } from "next-intl/server";
import { sendComplaint } from "@/app/actions/contactMessages";
import { Hero } from "../../../../../components/shared/Hero";
import { ContactContent } from "../../../../../components/layout/Contact/ContactContent";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { getPageMetadata } from "@/i18n/metadata";
import { GetContactData } from "@/apiServices/contact";
import { getFaqs } from "@/apiServices/faqs";
import { getPhoneCountries } from "../../../../../components/layout/Contact/phoneCountries";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("feedback");
}

export default async function FeedbackPage() {
  const locale = await getLocale();
  const [t, faqT, faqPageT, footerT, contact, faqData] = await Promise.all([
    getTranslations("FeedbackPage"),
    getTranslations("FAQ"),
    getTranslations("FAQPage"),
    getTranslations("Footer"),
    GetContactData({ locale }),
    getFaqs(1, "", false, locale),
  ]);
  const phoneCountries = getPhoneCountries(locale);
  const getPhones = (group) =>
    Array.isArray(group?.phones)
      ? group.phones.map((item) => item.number).filter(Boolean)
      : [];
  const faqContent = {
    title: faqT("title"),
    description: faqT("description"),
    items: faqData.docs.map((faq) => ({
      id: String(faq.id),
      question: locale === "ar" ? faq.QAR : faq.QEN,
      answer: locale === "ar" ? faq.AnswerAr : faq.AnswerEn,
    })),
    emptyState: faqPageT("emptyState"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };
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
      <PageStructuredData locale={locale} pageKey="feedback" />
      <Hero
        sectionId="feedback-intro"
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
        submitAction={sendComplaint}
        messageRequired
      />
      <Customers homeOnly />
      <FAQ locale={locale} content={faqContent} />
    </main>
  );
}
