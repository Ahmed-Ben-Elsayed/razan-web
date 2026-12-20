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
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("services");
}

const services = async ({ params, searchParams }) => {
  const { locale } = await params;
  const payload = await getPayload({ config });
  const servicesSettings = await payload.findGlobal({ slug: "services-page", depth: 2 }).catch(() => ({}));
  const hero = servicesSettings?.hero || {};
  const customers = servicesSettings?.customers || {};
  const blog = servicesSettings?.blog || {};
  const stats = servicesSettings?.stats || {};
  const recruitmentBanner = servicesSettings?.recruitmentBanner || {};
  const comments = servicesSettings?.comments || {};
  const text = (group, key) => group?.[`${key}Bilingual`]?.[locale] || group?.[`${key}${locale === "ar" ? "Ar" : "En"}`] || "";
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
  const blocks = {
    hero: <Hero secondaryHref="/about" title={hero.titleBilingual?.[locale] || hero.titleAr || hero.titleEn} description={hero.descriptionBilingual?.[locale] || hero.descriptionAr || hero.descriptionEn} image={hero.image?.url} imageAlt={hero.imageAltBilingual?.[locale] || hero.imageAltAr || hero.imageAltEn} />,
    stats: <StatsBanner content={{...stats, supportLabel: text(stats, "supportLabel"), supportDisplay: text(stats, "supportDisplay"), countriesLabel: text(stats, "countriesLabel"), countriesFormat: text(stats, "countriesFormat"), licenseLabel: text(stats, "licenseLabel"), backgroundImage: stats.backgroundImage?.url || ""}} />,
    services: <Services page={page} />,
    customers: <Customers content={{...customers, title: text(customers, "title"), description: text(customers, "description")}} />,
    recruitmentBanner: <RecruitmentBanner content={{...recruitmentBanner, title: text(recruitmentBanner, "title"), description: text(recruitmentBanner, "description"), imageAlt: text(recruitmentBanner, "imageAlt"), image: recruitmentBanner.image?.url}} />,
    comments: <Comments locale={locale} content={{...comments, ...commentsContent, title: comments.titleBilingual?.[locale] || comments.titleAr || commentsContent.title, description: comments.descriptionBilingual?.[locale] || comments.descriptionAr || commentsContent.description}} />,
    blog: <Blog content={{...blog, title: text(blog, "title"), description: text(blog, "description")}} />,
  };
  const defaultOrder = ["hero", "stats", "services", "customers", "recruitmentBanner", "comments", "blog"];
  const order = Array.isArray(servicesSettings?.sections) && servicesSettings.sections.length
    ? [...new Map(servicesSettings.sections.filter((item) => item.enabled !== false && blocks[item.sectionKey]).sort((a, b) => (a.order || 999) - (b.order || 999)).map((item) => [item.sectionKey, item])).values()].map((item) => item.sectionKey)
    : defaultOrder;
  return (
    <>
      <PageStructuredData locale={locale} pageKey="services" />
      {order.map((key) => <React.Fragment key={key}>{blocks[key]}</React.Fragment>)}
    </>
  );
};
export default services;
