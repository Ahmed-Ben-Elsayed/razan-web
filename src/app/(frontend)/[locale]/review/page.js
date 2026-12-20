import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { ReviewForm } from "../../../../../components/layout/Comments/ReviewForm";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";
import { getPayload } from "payload";
import config from "@payload-config";

export async function generateMetadata() {
  return getPageMetadata("review");
}

export default async function ReviewPage() {
  const locale = await getLocale();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "review-page", depth: 2 }).catch(() => ({}));
  const hero = settings.hero || {};
  const localized = (key) => hero?.[`${key}Bilingual`]?.[locale] || "";
  const t = await getTranslations("ReviewPage");
  const content = {
    name: t("name"),
    namePlaceholder: t("namePlaceholder"),
    job: t("job"),
    jobPlaceholder: t("jobPlaceholder"),
    image: t("image"),
    comment: t("comment"),
    commentPlaceholder: t("commentPlaceholder"),
    submit: t("submit"),
    sending: t("sending"),
    success: t("success"),
    error: t("error"),
  };

  const blocks = {
    hero: <Hero sectionId="review-intro" image={hero.image?.url || "/about/about.svg"} imageWidth={1296} imageHeight={454} imageAlt={localized("imageAlt") || t("title")} title={localized("title") || t("title")} description={localized("description") || t("description")} showActions={false} />,
    form: <ReviewForm locale={locale} content={content} />,
  };
  const fallback = ["hero", "form"];
  const order = Array.isArray(settings.sections) && settings.sections.length ? [...new Map(settings.sections.filter((item) => item.enabled !== false && blocks[item.sectionKey]).sort((a, b) => (a.order || 999) - (b.order || 999)).map((item) => [item.sectionKey, item])).values()].map((item) => item.sectionKey) : fallback;
  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="review" />
      {order.map((key) => <span key={key} className="contents">{blocks[key]}</span>)}
    </main>
  );
}
