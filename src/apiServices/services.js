import config from "@payload-config";
import { getPayload } from "payload";
import { mapPageSeo } from "@/apiServices/seo";

const getMediaUrl = (media) =>
  media && typeof media === "object" && typeof media.url === "string"
    ? media.url
    : "";

const mapService = (service, locale) => {
  const isArabic = locale === "ar";
  return {
    id: String(service.id),
    slug: service.slug,
    title: isArabic ? service.titleAr : service.titleEn,
    description: isArabic ? service.descriptionAr : service.descriptionEn,
    features: (Array.isArray(service.features) ? service.features : [])
      .map((feature) => (isArabic ? feature.textAr : feature.textEn))
      .filter(Boolean),
    heroImage: getMediaUrl(service.heroImage),
    heroTitle: isArabic ? service.heroTitleAr : service.heroTitleEn,
    heroDescription: isArabic
      ? service.heroDescriptionAr
      : service.heroDescriptionEn,
    layout: service.layout || "four-image",
    includeCandidates: service.includeCandidates === true,
    showCountries: service.showCountries === true,
    seo: mapPageSeo(service.seo, locale),
    gallery: (Array.isArray(service.gallery) ? service.gallery : [])
      .map((item) => ({
        url: getMediaUrl(item.image),
        alt: isArabic ? item.altAr : item.altEn,
      }))
      .filter((item) => item.url),
  };
};

const validateLocale = (locale) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Service locale must be Arabic or English.");
  }
};

export const GetServices = async ({ locale = "ar", navbarOnly = false } = {}) => {
  validateLocale(locale);

  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "services",
    depth: 1,
    locale: "all",
    where: {
      and: [
        { isPublished: { equals: true } },
        ...(navbarOnly ? [{ showInNavbar: { equals: true } }] : []),
      ],
    },
    limit: 0,
    pagination: false,
    sort: "order",
  });

  return result.docs.map((service) => mapService(service, locale));
};

export const GetServicesPage = async ({ locale = "ar", page = 1 } = {}) => {
  validateLocale(locale);
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new RangeError("Service page must be a positive integer.");
  }

  const payload = await getPayload({ config });
  const findPage = (pageNumber) =>
    payload.find({
      collection: "services",
      depth: 1,
      locale: "all",
      where: { isPublished: { equals: true } },
      limit: 12,
      page: pageNumber,
      pagination: true,
      sort: "order",
    });

  let result = await findPage(page);
  if (result.totalPages > 0 && page > result.totalPages) {
    result = await findPage(result.totalPages);
  }

  return {
    docs: result.docs.map((service) => mapService(service, locale)),
    page: result.page,
    totalPages: result.totalPages,
    totalDocs: result.totalDocs,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
  };
};

export const GetServiceBySlug = async ({ slug, locale = "ar" } = {}) => {
  validateLocale(locale);
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "services",
    depth: 1,
    locale: "all",
    where: {
      and: [
        { isPublished: { equals: true } },
        { slug: { equals: slug } },
      ],
    },
    limit: 1,
    pagination: false,
  });

  return result.docs[0] ? mapService(result.docs[0], locale) : null;
};
