import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { FAQPage } from "../../../../../components/layout/FAQPage/FAQPage";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { getFaqs } from "@/apiServices/faqs";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("faq");
}

export default async function FAQRoutePage({ searchParams }) {
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "faq-page", depth: 2 }).catch(() => ({}));
  const hero = settings.hero || {};
  const pageText = (key) => hero?.[`${key}Bilingual`]?.[locale] || "";
  const text = (group,key) => group?.[`${key}Bilingual`]?.[locale] || "";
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
    title: pageText("title") || pageT("title"),
    description: pageText("description") || pageT("description"),
    imageAlt: pageText("imageAlt") || pageT("imageAlt"),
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

  const blocks = {
    hero: <Hero sectionId="faq-intro" image={hero.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={content.imageAlt} title={content.title} description={content.description} primaryCta={content.primaryCta} secondaryCta={content.secondaryCta} secondaryHref="#faq-list" />,
    questions: <FAQPage key={`${content.activeCategoryId}-${content.pagination.page}`} locale={locale} content={content} />,
    customers: <Customers content={{...settings.customers,title:text(settings.customers,"title"),description:text(settings.customers,"description")}} />,
    blog: <Blog content={{...settings.blog,title:text(settings.blog,"title"),description:text(settings.blog,"description")}} />,
  };
  const fallback = ["hero","questions","customers","blog"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter(x=>x.enabled!==false&&blocks[x.sectionKey]).sort((a,b)=>(a.order||999)-(b.order||999)).map(x=>[x.sectionKey,x])).values()].map(x=>x.sectionKey) : fallback;
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="faq" />
      {order.map(key=><span key={key} className="contents">{blocks[key]}</span>)}
    </main>
  );
}
