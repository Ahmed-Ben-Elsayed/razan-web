import { ArticleContent } from "../../../../../../../components/layout/Blog/ArticleContent";
import { ArticleHero } from "../../../../../../../components/layout/Blog/ArticleHero";
import { getTranslations } from "next-intl/server";
import { FAQ } from "../../../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { getBlogPost } from "@/apiServices/blogs";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  return getPageMetadata("blogArticle");
}

export default async function BlogArticlePage({ params }) {
  const { locale, category, slug } = await params;
  const article = await getBlogPost(locale, category, slug);
  if (!article) notFound();

  const t = await getTranslations("Blog.articleUi");
  const faqT = await getTranslations("FAQ");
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
      <ArticleHero article={article} content={content} locale={locale} />
      <ArticleContent article={article} content={content} locale={locale} />
      <FAQ locale={locale} content={faqContent} />
      <Blog />
    </main>
  );
}
