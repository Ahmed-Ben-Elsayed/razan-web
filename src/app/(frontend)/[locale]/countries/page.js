import { getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { StatsBanner } from "../../../../../components/shared/StatsBanner";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { Comments } from "../../../../../components/layout/Comments/Comments";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { CountriesData } from "../../../../../components/layout/Countries/CountriesData";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("countries");
}

export default async function CountriesPage({ params, searchParams }) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "countries-page", depth: 2 }).catch(() => ({}));
  const text = (group, key) => group?.[`${key}Bilingual`]?.[locale] || group?.[`${key}${locale === "ar" ? "Ar" : "En"}`] || "";
  const introT = await getTranslations("CountriesIntro");
  const countriesT = await getTranslations("Countries");
  const faqT = await getTranslations("FAQ");

  const commentsT = await getTranslations("Comments");
  const commentsContent = {
    title: commentsT("title"),
    description: commentsT("description"),
    author: commentsT("author"),
    role: commentsT("role"),
    quote: commentsT("quote"),
    paginationLabel: commentsT("paginationLabel"),
    previous: commentsT("previous"),
    next: commentsT("next"),
    page: commentsT("page"),
  };
  const faqContent = {
    title: faqT("title"),
    description: faqT("description"),
    items: faqT.raw("items"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };
  const countriesContent = {
    title: text(settings.countries || {}, "title") || introT("title"),
    description: text(settings.countries || {}, "description") || introT("description"),
    browse: countriesT("browse"),
    priceStartsFrom: countriesT("priceStartsFrom"),
    currency: countriesT("currency"),
    paginationLabel: countriesT("paginationLabel"),
    previous: countriesT("previous"),
    next: countriesT("next"),
    page: countriesT("page"),
    chooseCountry: countriesT("chooseCountry"),
    jobsTitle: countriesT("jobsTitle"),
    galleryTitle: countriesT("galleryTitle"),
    emptyState: countriesT("emptyState"),
    primaryCta: introT("primaryCta"),
    secondaryCta: introT("secondaryCta"),
  };
  const selectedCountryId =
    typeof query.country === "string" ? query.country : undefined;

  const hero = settings.hero || {};
  const stats = settings.stats || {};
  const comments = settings.comments || {};
  const customers = settings.customers || {};
  const faq = settings.faq || {};
  const blog = settings.blog || {};
  const sections = {
    hero: <Hero sectionId="countries-intro" image={hero.image?.url || "/services/services-workers.svg"} imageAlt={text(hero, "imageAlt")} title={text(hero, "title") || introT("title")} description={text(hero, "description") || introT("description")} primaryCta={introT("primaryCta")} secondaryCta={introT("secondaryCta")} secondaryHref="#country-details" />,
    countries: <CountriesData locale={locale} content={{...countriesContent, chooseCountry: countriesT("chooseCountry"), jobsTitle: countriesT("jobsTitle"), galleryTitle: countriesT("galleryTitle"), emptyState: countriesT("emptyState")}} mode="catalog" selectedCountryId={selectedCountryId} />,
    stats: <StatsBanner content={{...stats, supportLabel: text(stats, "supportLabel"), supportDisplay: text(stats, "supportDisplay"), countriesLabel: text(stats, "countriesLabel"), countriesFormat: text(stats, "countriesFormat"), licenseLabel: text(stats, "licenseLabel"), backgroundImage: stats.backgroundImage?.url || ""}} />,
    customers: <Customers content={{...customers, title: text(customers, "title"), description: text(customers, "description")}} />,
    comments: <Comments locale={locale} content={{...commentsContent, title: text(comments, "title") || commentsContent.title, description: text(comments, "description") || commentsContent.description}} />,
    faq: <FAQ locale={locale} content={{...faqContent, title: text(faq, "title") || faqContent.title, description: text(faq, "description") || faqContent.description}} />,
    blog: <Blog content={{...blog, title: text(blog, "title"), description: text(blog, "description")}} />,
  };
  const defaultOrder = ["hero", "countries", "stats", "customers", "comments", "faq", "blog"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter((item) => item.enabled !== false && sections[item.sectionKey]).sort((a, b) => (a.order || 999) - (b.order || 999)).map((item) => [item.sectionKey, item])).values()].map((item) => item.sectionKey) : defaultOrder;
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="countries" />
      {order.map((key) => <span key={key} className="contents">{sections[key]}</span>)}
    </main>
  );
}
