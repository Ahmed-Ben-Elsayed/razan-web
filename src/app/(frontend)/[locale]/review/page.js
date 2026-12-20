import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "../../../../../components/shared/Hero";
import { ReviewForm } from "../../../../../components/layout/Comments/ReviewForm";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  return getPageMetadata("review");
}

export default async function ReviewPage() {
  const locale = await getLocale();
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

  return (
    <main className="flex-1">
      <PageStructuredData locale={locale} pageKey="review" />
      <Hero
        sectionId="review-intro"
        image="/about/about.svg"
        imageWidth={1296}
        imageHeight={454}
        imageAlt={t("title")}
        title={t("title")}
        description={t("description")}
        showActions={false}
      />
      <ReviewForm locale={locale} content={content} />
    </main>
  );
}
