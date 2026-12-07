import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../components/shared/Hero";
import { CustomerServiceTeam } from "../../../../components/layout/Customers/CustomerServiceTeam";
import { FAQ } from "../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../components/layout/Blog/Blog";

export async function generateMetadata() {
  const t = await getTranslations("CustomerServicePage");
  return { title: t("title"), description: t("description") };
}

export default async function CustomerServicePage() {
  const locale = await getLocale();
  const pageT = await getTranslations("CustomerServicePage");
  const teamT = await getTranslations("Customers");
  const faqT = await getTranslations("FAQ");

  const content = {
    searchLabel: pageT("searchLabel"),
    searchPlaceholder: pageT("searchPlaceholder"),
    contact: teamT("contact"),
    whatsapp: teamT("whatsapp"),
    emptyState: pageT("emptyState"),
    paginationLabel: pageT("paginationLabel"),
    previous: pageT("previous"),
    next: pageT("next"),
    agents: ["amal", "shahd", "eman", "amal", "shahd", "eman", "amal", "shahd", "eman"].map((id, index) => ({
      id,
      index,
      name: teamT(`${id}.name`),
      role: teamT(`${id}.role`),
      description: teamT(`${id}.description`),
    })),
  };
  const faqContent = {
    title: faqT("title"),
    description: faqT("description"),
    items: faqT.raw("items"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };

  return (
    <main className="flex-1">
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
      <CustomerServiceTeam locale={locale} content={content} />
      <FAQ locale={locale} content={faqContent} />
      <Blog />
    </main>
  );
}
