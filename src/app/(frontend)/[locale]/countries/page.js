import { getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { StatsBanner } from "../../../../../components/shared/StatsBanner";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { Comments } from "../../../../../components/layout/Comments/Comments";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { CountryDetails } from "../../../../../components/shared/CountryDetails";
import { getPageMetadata } from "@/i18n/metadata";

export async function generateMetadata() {
  return getPageMetadata("countries");
}

export default async function CountriesPage({ params }) {
  const { locale } = await params;
  const introT = await getTranslations("CountriesIntro");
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
  return (
    <main className="flex-1">
      <Hero
        sectionId="countries-intro"
        image="/services/services-workers.svg"
        title={introT("title")}
        description={introT("description")}
        primaryCta={introT("primaryCta")}
        secondaryCta={introT("secondaryCta")}
        secondaryHref="#country-details"
      />
      <CountryDetails />
      <StatsBanner />
      <Customers />
      <Comments locale={locale} content={commentsContent} />
      <FAQ locale={locale} content={faqContent} />
    <Blog />
    </main>
  );
}
