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

export async function generateMetadata() {
  return getPageMetadata("countries");
}

export default async function CountriesPage({ params, searchParams }) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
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
    title: introT("title"),
    description: introT("description"),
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

  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="countries" />
      <Hero
        sectionId="countries-intro"
        image="/services/services-workers.svg"
        title={introT("title")}
        description={introT("description")}
        primaryCta={introT("primaryCta")}
        secondaryCta={introT("secondaryCta")}
        secondaryHref="#country-details"
      />
      <CountriesData
        locale={locale}
        content={countriesContent}
        mode="catalog"
        selectedCountryId={selectedCountryId}
      />
      <StatsBanner />
      <Customers />
      <Comments locale={locale} content={commentsContent} />
      <FAQ locale={locale} content={faqContent} />
    <Blog />
    </main>
  );
}
