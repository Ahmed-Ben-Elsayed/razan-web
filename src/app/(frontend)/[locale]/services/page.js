import React from "react";
import { StatsBanner } from "../../../../../components/shared/StatsBanner";
import { CountriesData } from "../../../../../components/layout/Countries/CountriesData";
import { getTranslations } from "next-intl/server";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { Comments } from "../../../../../components/layout/Comments/Comments";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { Hero } from "../../../../../components/shared/Hero";
import { Services } from "../../../../../components/layout/Services/Services";
import { getPageMetadata } from "@/i18n/metadata";

export async function generateMetadata() {
  return getPageMetadata("services");
}

const services = async ({ params, searchParams }) => {
  const { locale } = await params;
  const query = await searchParams;
  const requestedPage = Number(query?.page ?? 1);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const countriesT = await getTranslations("Countries");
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
    paginationLabel: countriesT("paginationLabel"),
    previous: countriesT("previous"),
    next: countriesT("next"),
    page: countriesT("page"),
    chooseCountry: countriesT("chooseCountry"),
    jobsTitle: countriesT("jobsTitle"),
    galleryTitle: countriesT("galleryTitle"),
    emptyState: countriesT("emptyState"),
  };
  return (
    <>
      <Hero />
      <StatsBanner />
      <Services page={page} />
      <CountriesData locale={locale} content={countriesContent} />
      <Customers />
      <RecruitmentBanner />
      <Comments locale={locale} content={commentsContent} />
      <Blog />
    </>
  );
};
export default services;
