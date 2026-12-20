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
import { getFaqSectionContent } from "@/apiServices/faqs";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";
import { getPayload } from "payload";
import config from "@payload-config";

const defaultBlogPageSize = 6;

export async function generateMetadata() {
  return getPageMetadata("blog");
}

export default async function BlogRoutePage({ searchParams }) {
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "blog-page", depth: 2 }).catch(() => ({}));
  const hero = settings.hero || {};
  const blogPageSize = Math.max(1, Math.min(24, Number(settings.articles?.postLimit) || defaultBlogPageSize));
  const pageText = (key) => hero?.[`${key}Bilingual`]?.[locale] || "";
  const text = (group,key) => group?.[`${key}Bilingual`]?.[locale] || "";
  const params = await searchParams;
  const pageT = await getTranslations("BlogPage");
  const blogT = await getTranslations("Blog");
  const faqContent = await getFaqSectionContent(locale);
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
  const [{ articles, page: actualPage, totalPages, totalDocs }, featuredArticle] =
    await Promise.all([
      getBlogPosts(locale, {
        limit: blogPageSize,
        page,
        search,
        categoryId,
        excludeFeatured: true,
      }),
      getFeaturedBlogPost(locale),
    ]);
  const content = {
    title: pageText("title") || pageT("title"),
    description: pageText("description") || pageT("description"),
    imageAlt: pageText("imageAlt") || pageT("imageAlt"),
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
    authorLabel: blogT("authorLabel"),
  };
  const blocks = {
    hero: <Hero sectionId="blog-intro" image={hero.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={content.imageAlt} title={content.title} description={content.description} primaryCta={content.primaryCta} secondaryCta={content.secondaryCta} secondaryHref="#blog-articles" />,
    articles: <BlogPageContent key={`${search}:${categoryId}:${page}`} locale={locale} content={content} articles={articles} featuredArticle={featuredArticle} totalPages={totalPages} totalDocs={totalDocs} page={actualPage} search={search} activeCategory={categoryId} />,
    faq: <FAQ locale={locale} content={{...faqContent,title:text(settings.faq,"title")||faqContent.title,description:text(settings.faq,"description")||faqContent.description}} />,
    customers: <Customers content={{...settings.customers,title:text(settings.customers,"title"),description:text(settings.customers,"description")}} />,
  };
  const fallback = ["hero","articles","faq","customers"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter(x=>x.enabled!==false&&blocks[x.sectionKey]).sort((a,b)=>(a.order||999)-(b.order||999)).map(x=>[x.sectionKey,x])).values()].map(x=>x.sectionKey) : fallback;
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="blog" />
      {order.map(key=><span key={key} className="contents">{blocks[key]}</span>)}
    </main>
  );
}
