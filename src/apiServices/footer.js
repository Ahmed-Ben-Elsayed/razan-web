import config from "@payload-config";
import { getPayload } from "payload";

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

    return result.docs.map((country) => ({
      id: String(country.id),
      label:
        locale === "ar"
          ? country.nameAr || country.nameEn
          : country.nameEn || country.nameAr,
      href: `/countries?country=${encodeURIComponent(country.id)}#country-details`,
    })).filter((country) => country.label);
  } catch (error) {
    console.error("Unable to load footer countries.", error);
    return [];
  }
};
