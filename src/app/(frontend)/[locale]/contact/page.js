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
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("contact");
}

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "contact-page", depth: 2 }).catch(() => ({}));
  const hero = settings.hero || {};
  const pageText = (key) => hero?.[`${key}Bilingual`]?.[locale] || "";
  const text = (group,key) => group?.[`${key}Bilingual`]?.[locale] || "";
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

  const blocks = {
    hero: <Hero sectionId="contact-intro" image={hero.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={pageText("imageAlt") || t("imageAlt")} title={pageText("title") || t("title")} description={pageText("description") || t("description")} showActions={false} />,
    form: <ContactContent locale={locale} content={content} phoneCountries={phoneCountries} submitAction={sendContactMessage} serviceRequired={false} messageRequired />,
    customers: <Customers content={{...settings.customers,title:text(settings.customers,"title"),description:text(settings.customers,"description")}} />,
    recruitmentBanner: <RecruitmentBanner content={{...settings.recruitmentBanner,title:text(settings.recruitmentBanner,"title"),description:text(settings.recruitmentBanner,"description"),image:settings.recruitmentBanner?.image?.url,imageAlt:text(settings.recruitmentBanner,"imageAlt")}} />,
  };
  const fallback = ["hero","form","customers","recruitmentBanner"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter(x=>x.enabled!==false&&blocks[x.sectionKey]).sort((a,b)=>(a.order||999)-(b.order||999)).map(x=>[x.sectionKey,x])).values()].map(x=>x.sectionKey) : fallback;
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="contact" />
      {order.map(key=><span key={key} className="contents">{blocks[key]}</span>)}
    </main>
  );
}
