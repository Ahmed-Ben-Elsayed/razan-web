import config from "@payload-config";
import { getPayload } from "payload";

const getLocalizedValue = (value, locale) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  return value[locale] || value.ar || value.en || "";
};

export const mapPageSeo = (pageSeo, locale) => {
  if (!pageSeo || typeof pageSeo !== "object") return null;
  const image =
    pageSeo.ogImage &&
    typeof pageSeo.ogImage === "object" &&
    typeof pageSeo.ogImage.url === "string"
      ? pageSeo.ogImage
      : null;

  return {
    title:
      (locale === "ar" ? pageSeo.titleAr : pageSeo.titleEn) || "",
    description:
      (locale === "ar" ? pageSeo.descriptionAr : pageSeo.descriptionEn) || "",
    keywords:
      (locale === "ar" ? pageSeo.keywordsAr : pageSeo.keywordsEn) || "",
    canonicalUrl:
      (locale === "ar" ? pageSeo.canonicalUrlAr : pageSeo.canonicalUrlEn) || "",
    socialImageUrl: image?.url || "",
    socialImageAlt: getLocalizedValue(image?.alt, locale),
    socialImageWidth:
      typeof image?.width === "number" ? image.width : undefined,
    socialImageHeight:
      typeof image?.height === "number" ? image.height : undefined,
    schemaMarkup:
      (locale === "ar" ? pageSeo.schemaMarkupAr : pageSeo.schemaMarkupEn) || "",
    pageKey: pageSeo.pageKey || "",
    indexable:
      pageSeo.indexable === "index" || pageSeo.indexable === true
        ? true
        : pageSeo.indexable === "noindex" || pageSeo.indexable === false
          ? false
          : undefined,
  };
};

export const getSeoSettings = async ({ locale = "ar" } = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("SEO locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({
    slug: "seo",
    depth: 1,
    locale: "all",
  });
  const image =
    settings.socialImage &&
    typeof settings.socialImage === "object" &&
    typeof settings.socialImage.url === "string"
      ? settings.socialImage
      : null;
  const indexable =
    typeof settings.indexable === "boolean"
      ? settings.indexable
      : settings.allowIndexing !== false;

  return {
    siteName: getLocalizedValue(settings.siteName, locale),
    defaultTitle:
      (locale === "ar" ? settings.titleAr : settings.titleEn) ||
      getLocalizedValue(settings.defaultTitle, locale),
    titleTemplate: getLocalizedValue(settings.titleTemplate, locale),
    defaultDescription:
      (locale === "ar" ? settings.descriptionAr : settings.descriptionEn) ||
      getLocalizedValue(settings.defaultDescription, locale),
    keywords:
      (locale === "ar" ? settings.keywordsAr : settings.keywordsEn) ||
      getLocalizedValue(settings.keywords, locale),
    socialImageUrl:
      typeof settings.ogImage === "string" ? settings.ogImage.trim() : "",
    socialImage: image
      ? {
          url: image.url,
          alt: getLocalizedValue(image.alt, locale),
          width: typeof image.width === "number" ? image.width : undefined,
          height: typeof image.height === "number" ? image.height : undefined,
        }
      : null,
    schemaMarkup:
      typeof settings.schemaMarkup === "string"
        ? settings.schemaMarkup.trim()
        : "",
    headCode: typeof settings.headCode === "string" ? settings.headCode.trim() : "",
    bodyCode: typeof settings.bodyCode === "string" ? settings.bodyCode.trim() : "",
    canonicalUrl:
      typeof settings.canonicalUrl === "string"
        ? settings.canonicalUrl.trim()
        : "",
    pageSeo: Array.isArray(settings.pageSeo)
      ? settings.pageSeo.map((entry) => ({
          pageKey: entry.pageKey,
          ...mapPageSeo(entry, locale),
        }))
      : [],
    allowIndexing: indexable,
    allowFollowing: settings.allowFollowing !== false,
    googleSiteVerification:
      typeof settings.googleSiteVerification === "string"
        ? settings.googleSiteVerification.trim()
        : "",
    bingSiteVerification:
      typeof settings.bingSiteVerification === "string"
        ? settings.bingSiteVerification.trim()
        : "",
  };
};
