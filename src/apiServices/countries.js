import config from "@payload-config";
import { getPayload } from "payload";
import { createSlug } from "../utils/createSlug.js";

const getLocalizedValue = (value, locale) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  return value[locale] || value.ar || value.en || "";
};

const getMediaUrl = (media) =>
  media && typeof media === "object" && typeof media.url === "string"
    ? media.url
    : "";

const getMediaDimension = (media, dimension, fallback) =>
  media &&
  typeof media === "object" &&
  typeof media[dimension] === "number" &&
  media[dimension] > 0
    ? media[dimension]
    : fallback;

export const GetCountries = async ({
  locale = "ar",
  homeOnly = false,
  navbarOnly = false,
} = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Country locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "countries",
    depth: 1,
    locale: "all",
    where: {
      and: [
        { isActive: { equals: true } },
        ...(homeOnly ? [{ showInHome: { equals: true } }] : []),
        ...(navbarOnly ? [{ showInNavbar: { equals: true } }] : []),
      ],
    },
    limit: homeOnly ? 8 : 1000,
    pagination: false,
    sort: "nameAr",
  });

  return result.docs.map((country) => {
    const jobs = Array.isArray(country.jobs) ? country.jobs : [];
    const gallery = Array.isArray(country.Gallery) ? country.Gallery : [];
    const isArabic = locale === "ar";
    const englishName =
      getLocalizedValue(country.nameEn, "en") ||
      getLocalizedValue(country.nameAr, "ar");
    const slug = createSlug(englishName) || String(country.id);

    return {
      id: String(country.id),
      slug,
      name:
        getLocalizedValue(isArabic ? country.nameAr : country.nameEn, locale) ||
        getLocalizedValue(isArabic ? country.nameEn : country.nameAr, locale),
      workforce:
        getLocalizedValue(isArabic ? country.TagAr : country.TagEn, locale) ||
        getLocalizedValue(isArabic ? country.TagEn : country.TagAr, locale),
      recruitmentPrice:
        typeof country.recruitmentPrice === "number"
          ? country.recruitmentPrice
          : null,
      title:
        getLocalizedValue(isArabic ? country.titleAr : country.titleEn, locale) ||
        getLocalizedValue(isArabic ? country.titleEn : country.titleAr, locale),
      description:
        getLocalizedValue(isArabic ? country.descAr : country.descEn, locale) ||
        getLocalizedValue(isArabic ? country.descEn : country.descAr, locale),
      flagUrl: getMediaUrl(country.flag),
      mapUrl: getMediaUrl(country.map),
      mapWidth: getMediaDimension(country.map, "width", 180),
      mapHeight: getMediaDimension(country.map, "height", 190),
      jobs: jobs
        .map((job) =>
          getLocalizedValue(isArabic ? job.titleAr : job.titleEn, locale) ||
          getLocalizedValue(isArabic ? job.titleEn : job.titleAr, locale),
        )
        .filter(Boolean),
      gallery: gallery.map((image) => getMediaUrl(image)).filter(Boolean),
    };
  });
};

export const GetCountriesCount = async () => {
  const payload = await getPayload({ config });
  const result = await payload.count({
    collection: "countries",
    where: { isActive: { equals: true } },
  });

  return result.totalDocs;
};
