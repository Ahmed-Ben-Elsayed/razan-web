import { ArticleContent } from "../../../../../../../components/layout/Blog/ArticleContent";
import { ArticleHero } from "../../../../../../../components/layout/Blog/ArticleHero";
import { getTranslations } from "next-intl/server";
import { FAQ } from "../../../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { getBlogPost } from "@/apiServices/blogs";
import { getFaqSectionContent } from "@/apiServices/faqs";
import { notFound } from "next/navigation";
import { PageStructuredData } from "../../../../../../../components/shared/PageStructuredData";

export async function generateMetadata({ params }) {
  const { locale, category, slug } = await params;
  const article = await getBlogPost(locale, category, slug);
  if (!article) return getPageMetadata(null, { pageKey: "blogArticle" });

  return getPageMetadata(null, {
    pageKey: "blogArticle",
    pageSeo: article.seo,
    title: article.title,
    description: article.description,
  });
}

export default async function BlogArticlePage({ params }) {
  const { locale, category, slug } = await params;
  const article = await getBlogPost(locale, category, slug);
  if (!article) notFound();

  const [t, faqContent, blogT] = await Promise.all([
    getTranslations("Blog.articleUi"),
    getFaqSectionContent(locale),
    getTranslations("Blog"),
  ]);
  const content = {
    breadcrumbLabel: t("breadcrumbLabel"),
    blogLabel: t("blogLabel"),
    categoryPrefix: t("categoryPrefix"),
    shareLabel: t("shareLabel"),
    introduction: t("introduction"),
    conclusion: t("conclusion"),
    tocTitle: t("tocTitle"),
    ctaTitle: t("ctaTitle"),
    ctaDescription: t("ctaDescription"),
    ctaButton: t("ctaButton"),
    authorLabel: blogT("authorLabel"),
  };
  return (
    <main className="flex-1">
      <PageStructuredData
        locale={locale}
        pageKey="blogArticle"
        pageSeo={article.seo}
      />
      <ArticleHero article={article} content={content} locale={locale} />
      <ArticleContent article={article} content={content} locale={locale} />
      <FAQ locale={locale} content={faqContent} />
      <Blog />
    </main>
  );
}
