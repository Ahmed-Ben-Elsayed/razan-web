import { getLocale, getTranslations } from "next-intl/server";
import { getSeoSettings } from "@/apiServices/seo";
import { getSiteOrigin } from "@/utils/siteUrl";

const getKeywordList = (keywords) =>
  keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

function getSharedMetadata(seo, locale, siteName, title, description) {
  const image = seo.socialImage;
  const imageMetadata = image
    ? [
        {
          url: image.url,
          ...(image.width ? { width: image.width } : {}),
          ...(image.height ? { height: image.height } : {}),
          ...(image.alt ? { alt: image.alt } : {}),
        },
      ]
    : undefined;
  const verification = {
    ...(seo.googleSiteVerification
      ? { google: seo.googleSiteVerification }
      : {}),
    ...(seo.bingSiteVerification
      ? { other: { "msvalidate.01": seo.bingSiteVerification } }
      : {}),
  };

  return {
    metadataBase: new URL(getSiteOrigin()),
    ...(getKeywordList(seo.keywords).length
      ? { keywords: getKeywordList(seo.keywords) }
      : {}),
    robots: {
      index: seo.allowIndexing,
      follow: seo.allowFollowing,
      googleBot: {
        index: seo.allowIndexing,
        follow: seo.allowFollowing,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      siteName,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      ...(imageMetadata ? { images: imageMetadata } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
    ...(Object.keys(verification).length ? { verification } : {}),
  };
}

export async function getSiteMetadata() {
  const locale = await getLocale();
  const [siteT, seo] = await Promise.all([
    getTranslations("Metadata"),
    getSeoSettings({ locale }),
  ]);
  const siteName = seo.siteName || siteT("title");
  const defaultTitle = seo.defaultTitle || siteT("title");
  const defaultDescription = seo.defaultDescription || siteT("description");
  const titleTemplate = seo.titleTemplate.trim();

  return {
    ...getSharedMetadata(seo, locale, siteName, defaultTitle, defaultDescription),
    title: titleTemplate
      ? { default: defaultTitle, template: titleTemplate }
      : defaultTitle,
    description: defaultDescription,
  };
}

export async function getPageMetadata(page, overrides = {}) {
  const locale = await getLocale();
  const [pageT, siteT, seo] = await Promise.all([
    page ? getTranslations(`Metadata.pages.${page}`) : Promise.resolve(null),
    getTranslations("Metadata"),
    getSeoSettings({ locale }),
  ]);
  const siteName = seo.siteName || siteT("title");
  const title =
    overrides.title ||
    pageT?.("title") ||
    seo.defaultTitle ||
    siteName;
  const description =
    overrides.description ||
    pageT?.("description") ||
    seo.defaultDescription ||
    siteT("description");

  return {
    ...getSharedMetadata(seo, locale, siteName, title, description),
    title,
    description,
  };
}
