import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { FAQPage } from "../../../../../components/layout/FAQPage/FAQPage";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { getFaqs } from "@/apiServices/faqs";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("faq");
}

export default async function FAQRoutePage({ searchParams }) {
  const locale = await getLocale();
  const params = await searchParams;
  const requestedPage = Number(params?.page ?? 1);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const categoryId =
    typeof params?.category === "string" ? params.category : "";
  const [pageT, faqT, faqData] = await Promise.all([
    getTranslations("FAQPage"),
    getTranslations("FAQ"),
    getFaqs(page, categoryId, false, locale),
  ]);

  const content = {
    title: pageT("title"),
    description: pageT("description"),
    imageAlt: pageT("imageAlt"),
    primaryCta: pageT("primaryCta"),
    secondaryCta: pageT("secondaryCta"),
    questionsLabel: pageT("questionsLabel"),
    categoriesLabel: pageT("categoriesLabel"),
    allCategoriesLabel: pageT("categories.all"),
    categories: faqData.categories.map((category) => ({
      id: String(category.id),
      label: locale === "ar" ? category.titleAr : category.titleEn,
      count: category.count,
    })),
    totalQuestionsCount: faqData.totalCount,
    activeCategoryId: categoryId || "all",
    items: faqData.docs.map((faq) => ({
      id: String(faq.id),
      question: locale === "ar" ? faq.QAR : faq.QEN,
      answer: locale === "ar" ? faq.AnswerAr : faq.AnswerEn,
      category:
        faq.category && typeof faq.category === "object"
          ? String(faq.category.id)
          : String(faq.category ?? ""),
    })),
    pagination: {
      page: faqData.page,
      totalPages: faqData.totalPages,
      hasPrevPage: faqData.hasPrevPage,
      hasNextPage: faqData.hasNextPage,
    },
    paginationLabel: pageT("paginationLabel"),
    previousPageLabel: pageT("previousPage"),
    nextPageLabel: pageT("nextPage"),
    emptyState: pageT("emptyState"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };

  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="faq" />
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
      <FAQPage
        key={`${content.activeCategoryId}-${content.pagination.page}`}
        locale={locale}
        content={content}
      />
      <Customers />
      <Blog />
    </main>
  );
}
