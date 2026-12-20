import { getLocale, getTranslations } from "next-intl/server";
import { GetFooter } from "../../../../../src/apiServices/footer";
import { LegalPage } from "../../../../../components/shared/LegalPage";
import { getPageMetadata } from "@/i18n/metadata";
import { PageStructuredData } from "../../../../../components/shared/PageStructuredData";

export async function generateMetadata() {
  const t = await getTranslations("Footer");
  return getPageMetadata(null, { pageKey: "terms", title: t("terms") });
}

export default async function TermsPage() {
  const locale = await getLocale();
  const t = await getTranslations("Footer");
  const footer = await GetFooter({ locale });

  return (
    <>
      <PageStructuredData locale={locale} pageKey="terms" />
      <LegalPage
        locale={locale}
        title={t("terms")}
        content={locale === "ar" ? footer?.termsContentAr : footer?.termsContentEn}
        emptyMessage={t("contentUnavailable")}
      />
    </>
  );
}
