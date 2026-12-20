import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { CustomerServiceTeam } from "../../../../../components/layout/Customers/CustomerServiceTeam";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { GetAllCustomers } from "@/apiServices/customers";
import { getFaqSectionContent } from "@/apiServices/faqs";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("customerService");
}

export default async function CustomerServicePage() {
  const locale = await getLocale();
  const pageT = await getTranslations("CustomerServicePage");
  const teamT = await getTranslations("Customers");
  const [faqContent, customers] = await Promise.all([
    getFaqSectionContent(locale),
    GetAllCustomers(1),
  ]);
  const content = {
    searchLabel: pageT("searchLabel"),
    searchPlaceholder: pageT("searchPlaceholder"),
    contact: teamT("contact"),
    whatsapp: teamT("whatsapp"),
    emptyState: pageT("emptyState"),
    paginationLabel: pageT("paginationLabel"),
    previous: pageT("previous"),
    next: pageT("next"),
  };
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="customerService" />
      <Hero
        sectionId="customer-service-intro"
        image="/about/about.svg"
        imageWidth={1296}
        imageHeight={454}
        imageAlt={pageT("imageAlt")}
        title={pageT("title")}
        description={pageT("description")}
        showActions={false}
      />
      <CustomerServiceTeam
        locale={locale}
        content={content}
        initialCustomers={customers}
      />
      <FAQ locale={locale} content={faqContent} />
      <Blog />
    </main>
  );
}
