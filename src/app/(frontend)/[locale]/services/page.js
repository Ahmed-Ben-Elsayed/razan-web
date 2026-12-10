import React from "react";
import { StatsBanner } from "../../../../../components/shared/StatsBanner";
import { Countries } from "../../../../../components/layout/Countries/Countries";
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

const services = async ({ params }) => {
  const { locale } = await params;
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
  return (
    <>
      <Hero />
      <StatsBanner />
      <Services />
      <Countries locale={locale} content={countriesContent} />
      <Customers />
      <RecruitmentBanner />
      <Comments locale={locale} content={commentsContent} />
      <Blog />
    </>
  );
};
export default services;
