import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { CustomerServiceTeam } from "../../../../../components/layout/Customers/CustomerServiceTeam";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { GetAllCustomers } from "@/apiServices/customers";
import { getFaqSectionContent } from "@/apiServices/faqs";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("customerService");
}

export default async function CustomerServicePage() {
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "customer-service-page", depth: 2 }).catch(() => ({}));
  const text = (group, key) => group?.[`${key}Bilingual`]?.[locale] || group?.[`${key}${locale === "ar" ? "Ar" : "En"}`] || "";
  const pageT = await getTranslations("CustomerServicePage");
  const teamT = await getTranslations("Customers");
  const [faqContent, customers] = await Promise.all([
    getFaqSectionContent(locale),
    GetAllCustomers(1),
  ]);
  const content = {
    searchLabel: text(settings.team, "searchLabel") || pageT("searchLabel"),
    searchPlaceholder: text(settings.team, "searchPlaceholder") || pageT("searchPlaceholder"),
    contact: teamT("contact"),
    whatsapp: teamT("whatsapp"),
    emptyState: pageT("emptyState"),
    paginationLabel: pageT("paginationLabel"),
    previous: pageT("previous"),
    next: pageT("next"),
  };
  const hero = settings.hero || {};
  const faq = settings.faq || {};
  const blog = settings.blog || {};
  const sections = {
    hero: <Hero sectionId="customer-service-intro" image={hero.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={text(hero, "imageAlt") || pageT("imageAlt")} title={text(hero, "title") || pageT("title")} description={text(hero, "description") || pageT("description")} showActions={false} />,
    team: <CustomerServiceTeam locale={locale} content={content} initialCustomers={customers} />,
    faq: <FAQ locale={locale} content={{...faqContent, title: text(faq, "title") || faqContent.title, description: text(faq, "description") || faqContent.description}} />,
    blog: <Blog content={{...blog, title: text(blog, "title"), description: text(blog, "description")}} />,
  };
  const defaultOrder = ["hero", "team", "faq", "blog"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter((item) => item.enabled !== false && sections[item.sectionKey]).sort((a, b) => (a.order || 999) - (b.order || 999)).map((item) => [item.sectionKey, item])).values()].map((item) => item.sectionKey) : defaultOrder;
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="customerService" />
      {order.map((key) => <span key={key} className="contents">{sections[key]}</span>)}
    </main>
  );
}
