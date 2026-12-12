import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { BlogPageContent } from "../../../../../components/layout/BlogPage/BlogPageContent";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { getPageMetadata } from "@/i18n/metadata";
import {
  getBlogCategories,
  getBlogPosts,
  getFeaturedBlogPost,
} from "@/apiServices/blogs";

const blogPageSize = 6;

export async function generateMetadata() {
  return getPageMetadata("blog");
}

export default async function BlogRoutePage({ searchParams }) {
  const locale = await getLocale();
  const params = await searchParams;
  const pageT = await getTranslations("BlogPage");
  const blogT = await getTranslations("Blog");
  const faqT = await getTranslations("FAQ");
  const categories = await getBlogCategories(locale);
  const requestedCategory =
    typeof params.category === "string" ? params.category : "";
  const categoryId = categories.some(
    (category) => category.id === requestedCategory,
  )
    ? requestedCategory
    : "";
  const search = typeof params.q === "string" ? params.q.trim() : "";
  const requestedPage =
    typeof params.page === "string" && /^\d+$/.test(params.page)
      ? Number.parseInt(params.page, 10)
      : 1;
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const showFeatured = !search && !categoryId;
  const [{ articles, page: actualPage, totalPages, totalDocs }, featuredArticle] =
    await Promise.all([
      getBlogPosts(locale, {
        limit: blogPageSize,
        page,
        search,
        categoryId,
        excludeFeatured: showFeatured,
      }),
      showFeatured && page === 1
        ? getFeaturedBlogPost(locale)
        : Promise.resolve(null),
    ]);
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
    categories,
    featuredLabel: pageT("featuredLabel"),
    emptyState: pageT("emptyState"),
    paginationLabel: pageT("paginationLabel"),
    previousPage: pageT("previousPage"),
    nextPage: pageT("nextPage"),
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
        key={`${search}:${categoryId}:${page}`}
        locale={locale}
        content={content}
        articles={articles}
        featuredArticle={featuredArticle}
        totalPages={totalPages}
        totalDocs={totalDocs}
        page={actualPage}
        search={search}
        activeCategory={categoryId}
      />
      <FAQ locale={locale} content={faqContent} />
      <Customers />
      <RecruitmentBanner />
    </main>
  );
}
