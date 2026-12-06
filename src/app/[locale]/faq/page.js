import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../components/shared/Hero";
import { FAQPage } from "../../../../components/layout/FAQPage/FAQPage";
import { Customers } from "../../../../components/layout/Customers/Customers";
import { Blog } from "../../../../components/layout/Blog/Blog";

export async function generateMetadata() {
  const t = await getTranslations("FAQPage");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function FAQRoutePage() {
  const locale = await getLocale();
  const pageT = await getTranslations("FAQPage");
  const faqT = await getTranslations("FAQ");

  const content = {
    title: pageT("title"),
    description: pageT("description"),
    imageAlt: pageT("imageAlt"),
    primaryCta: pageT("primaryCta"),
    secondaryCta: pageT("secondaryCta"),
    questionsLabel: pageT("questionsLabel"),
    categoriesLabel: pageT("categoriesLabel"),
    categories: {
      all: pageT("categories.all"),
      process: pageT("categories.process"),
      terms: pageT("categories.terms"),
      workforce: pageT("categories.workforce"),
      support: pageT("categories.support"),
    },
    items: faqT.raw("items"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };

  return (
    <main className="flex-1">
      <Hero
        sectionId="faq-intro"
        image="/about/about.svg"
        imageWidth={1296}
        imageHeight={454}
        imageAlt={content.imageAlt}
        title={content.title}
        description={content.description}
        primaryCta={content.primaryCta}
        secondaryCta={content.secondaryCta}
        secondaryHref="#faq-list"
      />
      <FAQPage locale={locale} content={content} />
         <Customers />
         <Blog/>
    </main>
  );
}
