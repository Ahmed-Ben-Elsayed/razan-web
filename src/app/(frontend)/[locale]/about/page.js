import { getLocale, getTranslations } from "next-intl/server";
import { OfficeOverview } from "../../../../../components/layout/about/OfficeOverview";
import { Features } from "../../../../../components/layout/Features/Features";
import { Hero } from "../../../../../components/shared/Hero";
import { Partners } from "../../../../../components/layout/Partners/Partners";
import { Customers } from "../../../../../components/layout/Customers/Customers";
import { Comments } from "../../../../../components/layout/Comments/Comments";
import { Solutions } from "../../../../../components/layout/Solutions/Solutions";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() { return getPageMetadata("about"); }

export default async function AboutPage() {
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "about-page", depth: 2 }).catch(() => ({}));
  const text = (group, key) => group?.[`${key}Bilingual`]?.[locale] || group?.[`${key}${locale === "ar" ? "Ar" : "En"}`] || "";
  const aboutT = await getTranslations("AboutPage");
  const featuresT = await getTranslations("Features");
  const commentsT = await getTranslations("Comments");
  const faqT = await getTranslations("FAQ");
  const featureTranslations = {
    title: text(settings.features, "title") || featuresT("title"),
    description: text(settings.features, "description") || featuresT("description"),
    primaryCta: featuresT("primaryCta"), secondaryCta: featuresT("secondaryCta"),
    licenseTitle: text(settings.features?.license, "title") || featuresT("licenseTitle"),
    licenseDescription: text(settings.features?.license, "description") || featuresT("licenseDescription"),
    licenseNumber: text(settings.features?.license, "number") || featuresT("licenseNumber"),
    qualityTitle: text(settings.features?.quality, "title") || featuresT("qualityTitle"),
    qualityDescription: text(settings.features?.quality, "description") || featuresT("qualityDescription"),
    experienceTitle: text(settings.features?.experience, "title") || featuresT("experienceTitle"),
    experienceDescription: text(settings.features?.experience, "description") || featuresT("experienceDescription"),
  };
  const commentsContent = { title: text(settings.comments,"title") || commentsT("title"), description: text(settings.comments,"description") || commentsT("description"), author: commentsT("author"), role: commentsT("role"), quote: commentsT("quote"), paginationLabel: commentsT("paginationLabel"), previous: commentsT("previous"), next: commentsT("next"), page: commentsT("page") };
  const faqContent = { title: text(settings.faq,"title") || faqT("title"), description: text(settings.faq,"description") || faqT("description"), items: faqT.raw("items"), ctaTitle: faqT("ctaTitle"), ctaDescription: faqT("ctaDescription"), ctaButton: faqT("ctaButton") };
  const office = settings.office || {};
  const imageUrls = (items) => (Array.isArray(items) ? items.map((item) => item?.image?.url).filter(Boolean) : []);
  const blocks = {
    hero: <Hero sectionId="about-intro" image={settings.hero?.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={text(settings.hero,"imageAlt") || aboutT("heroImageAlt")} title={text(settings.hero,"title") || aboutT("title")} description={text(settings.hero,"description") || aboutT("description")} primaryCta={aboutT("primaryCta")} secondaryCta={aboutT("secondaryCta")} secondaryHref="#office-story" />,
    office: <OfficeOverview content={{missionTitle:text(office,"missionTitle"),missionDescription:text(office,"missionDescription"),visionTitle:text(office,"visionTitle"),visionDescription:text(office,"visionDescription"),missionImages:imageUrls(office.missionGallery),visionImages:imageUrls(office.visionGallery)}} />,
    features: <Features locale={locale} translations={featureTranslations} servicesHref="/services" />,
    solutions: <Solutions content={{title:text(settings.solutions,"title"),description:text(settings.solutions,"description")}} />,
    customers: <Customers content={{title:text(settings.customers,"title"),description:text(settings.customers,"description")}} />,
    comments: <Comments locale={locale} content={commentsContent} />,
    faq: <FAQ locale={locale} content={faqContent} />,
    partners: <Partners content={{title:text(settings.partners,"title"),description:text(settings.partners,"description")}} />,
    blog: <Blog content={{...settings.blog,title:text(settings.blog,"title"),description:text(settings.blog,"description")}} />,
  };
  const defaultOrder = ["hero","office","features","solutions","customers","comments","faq","partners","blog"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter((item)=>item.enabled!==false && blocks[item.sectionKey]).sort((a,b)=>(a.order||999)-(b.order||999)).map((item)=>[item.sectionKey,item])).values()].map((item)=>item.sectionKey) : defaultOrder;
  return <main className="flex-1"><PageStructuredData locale={locale} pageKey="about" />{order.map((key)=><span key={key} className="contents">{blocks[key]}</span>)}</main>;
}
