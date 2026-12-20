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
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("feedback");
}

export default async function FeedbackPage() {
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "feedback-page", depth: 2 }).catch(() => ({}));
  const text = (group, key) => group?.[`${key}Bilingual`]?.[locale] || group?.[`${key}${locale === "ar" ? "Ar" : "En"}`] || "";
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

  const hero = settings.hero || {};
  const customers = settings.customers || {};
  const faq = settings.faq || {};
  const sections = {
    hero: <Hero sectionId="feedback-intro" image={hero.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={text(hero, "imageAlt") || t("imageAlt")} title={text(hero, "title") || t("title")} description={text(hero, "description") || t("description")} showActions={false} />,
    form: <ContactContent locale={locale} content={content} phoneCountries={phoneCountries} submitAction={sendComplaint} messageRequired />,
    customers: <Customers homeOnly content={{...customers, title: text(customers, "title"), description: text(customers, "description")}} />,
    faq: <FAQ locale={locale} content={{...faqContent, title: text(faq, "title") || faqContent.title, description: text(faq, "description") || faqContent.description}} />,
  };
  const defaultOrder = ["hero", "form", "customers", "faq"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter((item) => item.enabled !== false && sections[item.sectionKey]).sort((a, b) => (a.order || 999) - (b.order || 999)).map((item) => [item.sectionKey, item])).values()].map((item) => item.sectionKey) : defaultOrder;

  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="feedback" />
      {order.map((key) => <span key={key} className="contents">{sections[key]}</span>)}
    </main>
  );
}
