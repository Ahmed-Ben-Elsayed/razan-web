import { getLocale, getTranslations } from "next-intl/server";
import { GetFooter } from "../../../../../src/apiServices/footer";
import { LegalPage } from "../../../../../components/shared/LegalPage";
import { getPageMetadata } from "@/i18n/metadata";

export async function generateMetadata() {
  const t = await getTranslations("Footer");
  return getPageMetadata(null, { title: t("privacy") });
}

export default async function PrivacyPolicyPage() {
  const locale = await getLocale();
  const t = await getTranslations("Footer");
  const footer = await GetFooter({ locale });

  return (
    <LegalPage
      locale={locale}
      title={t("privacy")}
      content={locale === "ar" ? footer?.privacyPolicyAr : footer?.privacyPolicyEn}
      emptyMessage={t("contentUnavailable")}
    />
  );
}
