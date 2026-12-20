import { getLocale, getTranslations } from "next-intl/server";
import { OfficeOverview } from "../../../../../components/layout/about/OfficeOverview";
import { Features } from "../../../../../components/layout/Features/Features";
import { Hero } from "../../../../../components/shared/Hero";
import { StatsBanner } from "../../../../../components/shared/StatsBanner";
import { Partners } from "../../../../../components/layout/Partners/Partners";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { Comments } from "../../../../../components/layout/Comments/Comments";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { Solutions } from "../../../../../components/layout/Solutions/Solutions";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("about");
}

export default async function AboutPage() {
  const locale = await getLocale();
  const aboutT = await getTranslations("AboutPage");
  const featuresT = await getTranslations("Features");
  const commentsT = await getTranslations("Comments");
  const faqT = await getTranslations("FAQ");
  const featureTranslations = {
    title: featuresT("title"),
    description: featuresT("description"),
    primaryCta: featuresT("primaryCta"),
    secondaryCta: featuresT("secondaryCta"),
    licenseTitle: featuresT("licenseTitle"),
    licenseDescription: featuresT("licenseDescription"),
    licenseNumber: featuresT("licenseNumber"),
    qualityTitle: featuresT("qualityTitle"),
    qualityDescription: featuresT("qualityDescription"),
    experienceTitle: featuresT("experienceTitle"),
    experienceDescription: featuresT("experienceDescription"),
  };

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
      <PageStructuredData locale={locale} pageKey="about" />
      <Hero
        sectionId="about-intro"
        image="/about/about.svg"
        imageWidth={1296}
        imageHeight={454}
        imageAlt={aboutT("heroImageAlt")}
        title={aboutT("title")}
        description={aboutT("description")}
        primaryCta={aboutT("primaryCta")}
        secondaryCta={aboutT("secondaryCta")}
        secondaryHref="#office-story"
      />
      <OfficeOverview />
      <Features
        locale={locale}
        translations={featureTranslations}
        servicesHref="/services"
      />
      <Solutions />
      <Customers />
      <Comments locale={locale} content={commentsContent} />
      <FAQ locale={locale} content={faqContent} />
      <Partners />
      <Blog />
    </main>
  );
}
