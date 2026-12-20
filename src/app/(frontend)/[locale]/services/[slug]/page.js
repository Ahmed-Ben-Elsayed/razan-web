import React from "react";
import { Hero } from "../../../../../../components/shared/Hero";
import { StatsBanner } from "../../../../../../components/shared/StatsBanner";
import { getTranslations } from "next-intl/server";
import { Customers } from "../../../../../../components/layout/Customers/Customers";
import { RecruitmentBanner } from "../../../../../../components/shared/RecruitmentBanner";
import { Comments } from "../../../../../../components/layout/Comments/Comments";
import { Blog } from "../../../../../../components/layout/Blog/Blog";
import { CountriesData } from "../../../../../../components/layout/Countries/CountriesData";
import Candidates from "../../../../../../components/layout/Services/Candidates/Candidates";
import { Link } from "@/i18n/navigation";
import { ChevronLeft } from "lucide-react";
import { getPageMetadata } from "@/i18n/metadata";
import { notFound } from "next/navigation";
import { GetServiceBySlug } from "@/apiServices/services";
import {
  GetCandidateFilterOptions,
  GetCandidatesByService,
} from "@/apiServices/candidates";
import { PageStructuredData } from "../../../../../../components/shared/PageStructuredData";

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const service = await GetServiceBySlug({ slug, locale }).catch(() => null);
  if (service) {
    return getPageMetadata(null, {
      pageKey: "serviceDetails",
      pageSeo: service.seo,
      title: service.title,
      description: service.description,
    });
  }
  return getPageMetadata(null, { pageKey: "serviceDetails" });
}

const page = async ({ params }) => {
    const { locale, slug } = await params;
  const serviceId = slug;
  const service = await GetServiceBySlug({ slug: serviceId, locale }).catch((error) => {
    console.error("Unable to load service details.", error);
    return null;
  });
  if (!service) notFound();
  const [candidateData, candidateFilterOptions] = service.includeCandidates
    ? await Promise.all([
        GetCandidatesByService({ slug: serviceId, locale }),
        GetCandidateFilterOptions({ slug: serviceId, locale }),
      ])
    : [null, null];
   const commentsT = await getTranslations("Comments");
   const countriesT = await getTranslations("Countries");
   const countriesIntroT = await getTranslations("CountriesIntro");
   const countriesContent = {
     chooseCountry: countriesT("chooseCountry"),
     jobsTitle: countriesT("jobsTitle"),
     galleryTitle: countriesT("galleryTitle"),
     emptyState: countriesT("emptyState"),
     priceStartsFrom: countriesT("priceStartsFrom"),
     currency: countriesT("currency"),
     primaryCta: countriesIntroT("primaryCta"),
     secondaryCta: countriesIntroT("secondaryCta"),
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
  return (
    <>
      <PageStructuredData
        locale={locale}
        pageKey="serviceDetails"
        pageSeo={service.seo}
      />
      <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"} className="px-4 pt-10 sm:px-6 lg:px-16" dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-md text-[#000000]">
          <Link href="/services" className="cursor-pointer hover:underline">{locale === "ar" ? "خدماتنا" : "Services"}</Link>
          <ChevronLeft size={14} className={locale === "en" ? "rotate-180" : ""} aria-hidden="true" />
          <span className="font-semibold text-[#171411]">{service.title}</span>
        </div>
      </nav>
      <Hero
        showBreadcrumb={false}
        secondaryHref="/countries"
        title={service.heroTitle || service.title}
        description={service.heroDescription || service.description}
        image={service.heroImage}
      />
      <StatsBanner />
      {service.showCountries ? (
        <CountriesData
          locale={locale}
          content={countriesContent}
          mode="catalog"
          showCandidates={false}
          homeOnly
        />
      ) : null}
      {service.includeCandidates ? (
        <Candidates
          slug={serviceId}
          locale={locale}
          initialCandidates={candidateData.docs}
          initialPagination={candidateData}
          filterOptions={candidateFilterOptions}
        />
      ) : null}
      <Customers />
      <RecruitmentBanner />
      <Comments locale={locale} content={commentsContent} />
      <Blog />
    </>
  );
};
export default page;
