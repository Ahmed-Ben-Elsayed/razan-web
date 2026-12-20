import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import { Hero } from "../../../../components/layout/Hero/Hero";
import { Features } from "../../../../components/layout/Features/Features";
import { Solutions } from "../../../../components/layout/Solutions/Solutions";
import { StatsBanner } from "../../../../components/shared/StatsBanner";
import { CountriesData } from "../../../../components/layout/Countries/CountriesData";
import { Comments } from "../../../../components/layout/Comments/Comments";
import { Customers } from "../../../../components/layout/Customers/Customers";
import { FAQ } from "../../../../components/layout/FAQ/FAQ";
import { Partners } from "../../../../components/layout/Partners/Partners";
import { Blog } from "../../../../components/layout/Blog/Blog";
import { RecruitmentBanner } from "../../../../components/shared/RecruitmentBanner";
import { getPageMetadata } from "@/i18n/metadata";
import { getFaqs } from "@/apiServices/faqs";
import { getHomePageSettings } from "@/apiServices/homePage";
import { PageStructuredData } from "../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("home");
}

const withFallback = (value, fallback) => value || fallback;

export default async function HomePage({ params }) {
  const { locale } = await params;
  const [home, featuresT, countriesT, commentsT, faqT, faqs] = await Promise.all([
    getHomePageSettings(locale),
    getTranslations("Features"),
    getTranslations("Countries"),
    getTranslations("Comments"),
    getTranslations("FAQ"),
    getFaqs(1, "", true, locale),
  ]);

  const translations = {
    title: withFallback(home.features?.title, featuresT("title")),
    description: withFallback(home.features?.description, featuresT("description")),
    primaryCta: withFallback(home.features?.primaryCta, featuresT("primaryCta")),
    secondaryCta: withFallback(home.features?.secondaryCta, featuresT("secondaryCta")),
    licenseTitle: withFallback(home.features?.license?.title, featuresT("licenseTitle")),
    licenseDescription: withFallback(home.features?.license?.description, featuresT("licenseDescription")),
    licenseNumber: withFallback(home.features?.license?.number, featuresT("licenseNumber")),
    qualityTitle: withFallback(home.features?.quality?.title, featuresT("qualityTitle")),
    qualityDescription: withFallback(home.features?.quality?.description, featuresT("qualityDescription")),
    experienceTitle: withFallback(home.features?.experience?.title, featuresT("experienceTitle")),
    experienceDescription: withFallback(home.features?.experience?.description, featuresT("experienceDescription")),
  };
  const countriesContent = {
    title: withFallback(home.countries?.title, countriesT("title")),
    description: withFallback(home.countries?.description, countriesT("description")),
    browse: withFallback(home.countries?.browse, countriesT("browse")),
    priceStartsFrom: withFallback(home.countries?.priceStartsFrom, countriesT("priceStartsFrom")),
    currency: withFallback(home.countries?.currency, countriesT("currency")),
    primaryCta: withFallback(home.countries?.primaryCta, countriesT("primaryCta")),
    secondaryCta: withFallback(home.countries?.secondaryCta, countriesT("secondaryCta")),
    paginationLabel: countriesT("paginationLabel"),
    previous: countriesT("previous"),
    next: countriesT("next"),
    page: countriesT("page"),
    chooseCountry: withFallback(home.countries?.chooseCountry, countriesT("chooseCountry")),
    jobsTitle: withFallback(home.countries?.jobsTitle, countriesT("jobsTitle")),
    galleryTitle: withFallback(home.countries?.galleryTitle, countriesT("galleryTitle")),
    emptyState: withFallback(home.countries?.emptyState, countriesT("emptyState")),
  };
  const commentsContent = {
    title: withFallback(home.comments?.title, commentsT("title")),
    description: withFallback(home.comments?.description, commentsT("description")),
    author: commentsT("author"),
    role: commentsT("role"),
    quote: commentsT("quote"),
    paginationLabel: commentsT("paginationLabel"),
    previous: commentsT("previous"),
    next: commentsT("next"),
    page: commentsT("page"),
    addReview: withFallback(home.comments?.addReview, commentsT("addReview")),
  };
  const faqContent = {
    title: withFallback(home.faq?.title, faqT("title")),
    description: withFallback(home.faq?.description, faqT("description")),
    items: faqs.docs.map((faq) => ({
      id: String(faq.id),
      question: locale === "ar" ? faq.QAR : faq.QEN,
      answer: locale === "ar" ? faq.AnswerAr : faq.AnswerEn,
    })),
    emptyState: withFallback(home.faq?.emptyState, faqT("emptyState")),
    ctaTitle: withFallback(home.faq?.ctaTitle, faqT("ctaTitle")),
    ctaDescription: withFallback(home.faq?.ctaDescription, faqT("ctaDescription")),
    ctaButton: withFallback(home.faq?.ctaButton, faqT("ctaButton")),
  };

  const sections = {
    hero: <Hero homeContent={home.hero} />,
    features: <Features locale={locale} translations={translations} />,
    solutions: <Solutions content={home.solutions} />,
    stats: <StatsBanner content={home.stats} />,
    countries: (
      <CountriesData
        locale={locale}
        content={countriesContent}
      />
    ),
    comments: <Comments locale={locale} content={commentsContent} homeOnly />,
    recruitmentBanner: <RecruitmentBanner content={home.recruitmentBanner} />,
    customers: <Customers content={home.customers} />,
    faq: <FAQ locale={locale} content={faqContent} />,
    partners: <Partners content={home.partners} />,
    blog: <Blog content={home.blog} />,
  };

  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="home" />
      {home.sections.map((sectionKey) => (
        <Fragment key={sectionKey}>{sections[sectionKey]}</Fragment>
      ))}
    </main>
  );
}
