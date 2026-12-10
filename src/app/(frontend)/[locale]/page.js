import { getTranslations } from "next-intl/server";
import { Hero } from "../../../../components/layout/Hero/Hero";
import { Features } from "../../../../components/layout/Features/Features";
import { Solutions } from "../../../../components/layout/Solutions/Solutions";
import { StatsBanner } from "../../../../components/shared/StatsBanner";
import { Countries } from "../../../../components/layout/Countries/Countries";
import { Comments } from "../../../../components/layout/Comments/Comments";
import { Customers } from "../../../../components/layout/Customers/Customers";
import { FAQ } from "../../../../components/layout/FAQ/FAQ";
import { Partners } from "../../../../components/layout/Partners/Partners";
import { Blog } from "../../../../components/layout/Blog/Blog";
import { RecruitmentBanner } from "../../../../components/shared/RecruitmentBanner";
import { getPageMetadata } from "@/i18n/metadata";
import { getPartners } from "@/apiServices/parteners";
import { getFaqs } from "@/apiServices/faqs";

export async function generateMetadata() {
  return getPageMetadata("home");
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  const t = await getTranslations("Features");
  const countriesT = await getTranslations("Countries");
  const commentsT = await getTranslations("Comments");
  const faqT = await getTranslations("FAQ");
  const faqs = await getFaqs(1, "", true);
  const translations = {
    title: t("title"),
    description: t("description"),
    primaryCta: t("primaryCta"),
    secondaryCta: t("secondaryCta"),
    licenseTitle: t("licenseTitle"),
    licenseDescription: t("licenseDescription"),
    licenseNumber: t("licenseNumber"),
    qualityTitle: t("qualityTitle"),
    qualityDescription: t("qualityDescription"),
    experienceTitle: t("experienceTitle"),
    experienceDescription: t("experienceDescription"),
  };
  const countriesContent = {
    title: countriesT("title"),
    description: countriesT("description"),
    browse: countriesT("browse"),
    paginationLabel: countriesT("paginationLabel"),
    previous: countriesT("previous"),
    next: countriesT("next"),
    page: countriesT("page"),
    primaryCta: countriesT("primaryCta"),
    secondaryCta: countriesT("secondaryCta"),
    egypt: countriesT("egypt"),
    egyptType: countriesT("egyptType"),
    tunisia: countriesT("tunisia"),
    tunisiaType: countriesT("tunisiaType"),
    morocco: countriesT("morocco"),
    moroccoType: countriesT("moroccoType"),
    sudan: countriesT("sudan"),
    sudanType: countriesT("sudanType"),
    pakistan: countriesT("pakistan"),
    pakistanType: countriesT("pakistanType"),
    philippines: countriesT("philippines"),
    philippinesType: countriesT("philippinesType"),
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
    items: faqs.docs.map((faq) => ({
      id: String(faq.id),
      question: locale === "ar" ? faq.QAR : faq.QEN,
      answer: locale === "ar" ? faq.AnswerAr : faq.AnswerEn,
    })),
    emptyState: faqT("emptyState"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };
  
  return (
    <main className="flex-1">
      <Hero />
      <Features locale={locale} translations={translations} />
      <Solutions />
      <StatsBanner />
      <Countries locale={locale} content={countriesContent} />
      <Comments locale={locale} content={commentsContent} homeOnly />
      <RecruitmentBanner />
      <Customers homeOnly />
      <FAQ locale={locale} content={faqContent} />
      <Partners/>
      <Blog />
    </main>
  );
}
