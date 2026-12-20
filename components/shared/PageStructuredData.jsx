import { getSeoSettings } from "@/apiServices/seo";

export async function PageStructuredData({
  locale,
  pageKey,
  pageSeo: providedPageSeo,
}) {
  let pageSeo = providedPageSeo;
  if (!pageSeo?.schemaMarkup) {
    const settings = await getSeoSettings({ locale });
    pageSeo = settings.pageSeo.find((entry) => entry.pageKey === pageKey);
  }

  if (!pageSeo?.schemaMarkup) return null;

  let schema;
  try {
    schema = JSON.stringify(JSON.parse(pageSeo.schemaMarkup)).replace(
      /</g,
      "\\u003c",
    );
  } catch (error) {
    throw new Error(
      `Schema markup for "${pageKey}" must contain valid JSON.`,
      { cause: error },
    );
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schema }}
    />
  );
}
