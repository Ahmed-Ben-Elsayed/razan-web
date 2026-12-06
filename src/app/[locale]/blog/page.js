import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../components/shared/Hero";
import { RecruitmentBanner } from "../../../../components/shared/RecruitmentBanner";
import { BlogPageContent } from "../../../../components/layout/BlogPage/BlogPageContent";
import { Customers } from "../../../../components/layout/Customers/Customers";
import { FAQ } from "../../../../components/layout/FAQ/FAQ";

export async function generateMetadata() {
  const t = await getTranslations("BlogPage");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function BlogRoutePage() {
  const locale = await getLocale();
  const pageT = await getTranslations("BlogPage");
  const blogT = await getTranslations("Blog");
  const faqT = await getTranslations("FAQ");
  const categories = {
    methods: pageT("categories.methods"),
    requirements: pageT("categories.requirements"),
    guides: pageT("categories.guides"),
  };
  const categoryIds = ["methods", "requirements", "guides"];
  const articles = blogT.raw("articles").map((article, index) => {
    const category = categoryIds[index] ?? "guides";

    return {
      ...article,
      category,
      categoryLabel: categories[category],
    };
  });
  const content = {
    title: pageT("title"),
    description: pageT("description"),
    imageAlt: pageT("imageAlt"),
    primaryCta: pageT("primaryCta"),
    secondaryCta: pageT("secondaryCta"),
    articlesTitle: pageT("articlesTitle"),
    searchLabel: pageT("searchLabel"),
    searchPlaceholder: pageT("searchPlaceholder"),
    categoryLabel: pageT("categoryLabel"),
    allCategories: pageT("allCategories"),
    categories: [
      { id: "methods", label: categories.methods },
      { id: "requirements", label: categories.requirements },
      { id: "guides", label: categories.guides },
    ],
    featuredLabel: pageT("featuredLabel"),
    emptyState: pageT("emptyState"),
    readMore: blogT("readMore"),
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
        sectionId="blog-intro"
        image="/about/about.svg"
        imageWidth={1296}
        imageHeight={454}
        imageAlt={content.imageAlt}
        title={content.title}
        description={content.description}
        primaryCta={content.primaryCta}
        secondaryCta={content.secondaryCta}
        secondaryHref="#blog-articles"
      />
      <BlogPageContent
        locale={locale}
        content={content}
        articles={articles}
      />
      <FAQ locale={locale} content={faqContent} />
      <Customers />
      <RecruitmentBanner />
    </main>
  );
}
