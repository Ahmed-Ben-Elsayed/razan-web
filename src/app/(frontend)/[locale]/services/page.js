import React from "react";
import { StatsBanner } from "../../../../../components/shared/StatsBanner";
import { getTranslations } from "next-intl/server";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { RecruitmentBanner } from "../../../../../components/shared/RecruitmentBanner";
import { Comments } from "../../../../../components/layout/Comments/Comments";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { Hero } from "../../../../../components/shared/Hero";
import { Services } from "../../../../../components/layout/Services/Services";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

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
  return (
    <>
      <PageStructuredData locale={locale} pageKey="services" />
      <Hero />
      <StatsBanner />
      <Services page={page} />
      <Customers />
      <RecruitmentBanner />
      <Comments locale={locale} content={commentsContent} />
      <Blog />
    </>
  );
};
export default services;
