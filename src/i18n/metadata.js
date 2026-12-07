import { getTranslations } from "next-intl/server";

export async function getPageMetadata(page) {
  const t = await getTranslations(`Metadata.pages.${page}`);

  return {
    title: t("title"),
    description: t("description"),
  };
}
