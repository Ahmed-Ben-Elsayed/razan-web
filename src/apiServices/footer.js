import config from "@payload-config";
import { getPayload } from "payload";
import { createSlug } from "../utils/createSlug.js";

export const GetFooter = async ({ locale = "ar" } = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Footer locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });

  try {
    return await payload.findGlobal({
      slug: "footer",
      depth: 1,
      locale: "all",
    });
  } catch (error) {
    console.error("Unable to load footer settings.", error);
    return null;
  }
};

export const GetFooterCountries = async ({ locale = "ar" } = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Footer locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });

  try {
    const result = await payload.find({
      collection: "countries",
      depth: 0,
      locale: "all",
      pagination: false,
      limit: 100,
      sort: "nameAr",
      where: {
        and: [
          { isActive: { equals: true } },
          { showInFooter: { equals: true } },
        ],
      },
    });

    return result.docs
      .map((country) => {
        const getName = (value) =>
          typeof value === "string"
            ? value
            : value?.[locale] || value?.en || value?.ar || "";
        const nameEn = getName(country.nameEn);
        const nameAr = getName(country.nameAr);
        const slug = createSlug(nameEn || nameAr) || String(country.id);
        const label = locale === "ar" ? nameAr || nameEn : nameEn || nameAr;

        return {
          id: String(country.id),
          label,
          href: `/countries?country=${encodeURIComponent(slug)}#country-${encodeURIComponent(slug)}`,
        };
      })
      .filter((country) => country.label);
  } catch (error) {
    console.error("Unable to load footer countries.", error);
    return [];
  }
};

export const GetFooterServices = async ({ locale = "ar" } = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Footer locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });

  try {
    const result = await payload.find({
      collection: "services",
      depth: 0,
      locale: "all",
      pagination: false,
      limit: 100,
      sort: "order",
      where: {
        and: [
          { isPublished: { equals: true } },
          { showInFooter: { equals: true } },
        ],
      },
    });

    return result.docs.map((service) => ({
      id: String(service.id),
      label:
        locale === "ar"
          ? service.titleAr || service.titleEn
          : service.titleEn || service.titleAr,
      href: `/services/${service.slug}`,
    })).filter((service) => service.label && service.href);
  } catch (error) {
    console.error("Unable to load footer services.", error);
    return [];
  }
};
