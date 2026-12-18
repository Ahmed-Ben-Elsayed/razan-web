import config from "@payload-config";
import { getPayload } from "payload";

const getLocalizedValue = (value, locale) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  return value[locale] || value.ar || value.en || "";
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

  return {
    siteName: getLocalizedValue(settings.siteName, locale),
    defaultTitle: getLocalizedValue(settings.defaultTitle, locale),
    titleTemplate: getLocalizedValue(settings.titleTemplate, locale),
    defaultDescription: getLocalizedValue(settings.defaultDescription, locale),
    keywords: getLocalizedValue(settings.keywords, locale),
    socialImage: image
      ? {
          url: image.url,
          alt: getLocalizedValue(image.alt, locale),
          width: typeof image.width === "number" ? image.width : undefined,
          height: typeof image.height === "number" ? image.height : undefined,
        }
      : null,
    allowIndexing: settings.allowIndexing !== false,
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
