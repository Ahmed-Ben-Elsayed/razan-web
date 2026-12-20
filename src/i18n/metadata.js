import { getLocale, getTranslations } from "next-intl/server";
import { getSeoSettings } from "@/apiServices/seo";
import { getSiteOrigin } from "@/utils/siteUrl";

const getKeywordList = (keywords) =>
  keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

function getSharedMetadata(
  seo,
  locale,
  siteName,
  title,
  description,
  pageSeo = {},
) {
  const imageUrl =
    pageSeo.socialImageUrl || seo.socialImageUrl || seo.socialImage?.url;
  const imageMetadata = imageUrl
    ? [{
        url: imageUrl,
        ...((pageSeo.socialImageWidth || seo.socialImage?.width)
          ? { width: pageSeo.socialImageWidth || seo.socialImage.width }
          : {}),
        ...((pageSeo.socialImageHeight || seo.socialImage?.height)
          ? { height: pageSeo.socialImageHeight || seo.socialImage.height }
          : {}),
        ...((pageSeo.socialImageAlt || seo.socialImage?.alt)
          ? { alt: pageSeo.socialImageAlt || seo.socialImage.alt }
          : {}),
      }]
    : undefined;
  const verification = {
    ...(seo.googleSiteVerification
      ? { google: seo.googleSiteVerification }
      : {}),
    ...(seo.bingSiteVerification
      ? { other: { "msvalidate.01": seo.bingSiteVerification } }
      : {}),
  };

  const indexable =
    typeof pageSeo.indexable === "boolean"
      ? pageSeo.indexable
      : seo.allowIndexing;
  const metadata = {
    metadataBase: new URL(getSiteOrigin()),
    ...(getKeywordList(pageSeo.keywords || seo.keywords).length
      ? { keywords: getKeywordList(pageSeo.keywords || seo.keywords) }
      : {}),
    robots: {
      index: indexable,
      follow: seo.allowFollowing,
      googleBot: {
        index: indexable,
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
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
    ...(Object.keys(verification).length ? { verification } : {}),
  };
  const canonicalUrl =
    pageSeo.canonicalUrl ||
    (pageSeo.pageKey === "home" ? seo.canonicalUrl : "");
  if (canonicalUrl) metadata.alternates = { canonical: canonicalUrl };
  return metadata;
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
  const pageKey = overrides.pageKey || page;
  const configuredPageSeo =
    seo.pageSeo.find((entry) => entry.pageKey === pageKey) || {};
  const pageSeo = {
    ...configuredPageSeo,
    ...Object.fromEntries(
      Object.entries(overrides.pageSeo || {}).filter(
        ([, value]) => value !== "" && value !== undefined && value !== null,
      ),
    ),
  };
  const title =
    pageSeo.title ||
    overrides.title ||
    (pageKey === "home" ? seo.defaultTitle : "") ||
    pageT?.("title") ||
    seo.defaultTitle ||
    siteName;
  const description =
    pageSeo.description ||
    pageT?.("description") ||
    overrides.description ||
    seo.defaultDescription ||
    siteT("description");

  const metadata = {
    ...getSharedMetadata(seo, locale, siteName, title, description, {
      ...pageSeo,
      pageKey,
    }),
    title,
    description,
  };

  return metadata;
}
