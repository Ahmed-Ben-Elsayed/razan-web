import config from "@payload-config";
import { getPayload } from "payload";

const getMediaUrl = (media) =>
  media && typeof media === "object" && typeof media.url === "string"
    ? media.url
    : "";

const getServiceImage = (service) =>
  getMediaUrl(service.heroImage) ||
  (Array.isArray(service.gallery) ? getMediaUrl(service.gallery[0]?.image) : "");

export const GetSolutions = async ({ locale = "ar" } = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Solution locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const homePage = await payload.findGlobal({
    slug: "home-page",
    depth: 2,
  });
  const selectedServices = homePage?.solutions?.services;
  let services = Array.isArray(selectedServices) ? selectedServices : [];

  if (services.length === 0) {
    const legacySettings = await payload.findGlobal({
      slug: "solutions-section",
      depth: 2,
    });
    services = Array.isArray(legacySettings.services)
      ? legacySettings.services
      : [];
  }

  return services
    .filter(
      (service) =>
        service &&
        typeof service === "object" &&
        service.isPublished &&
        typeof service.slug === "string",
    )
    .map((service) => ({
      id: String(service.id),
      slug: service.slug,
      title:
        locale === "ar"
          ? (typeof service.titleAr === "string" && service.titleAr) ||
            (typeof service.titleEn === "string" && service.titleEn) ||
            ""
          : (typeof service.titleEn === "string" && service.titleEn) ||
            (typeof service.titleAr === "string" && service.titleAr) ||
            "",
      description:
        locale === "ar"
          ? (typeof service.descriptionAr === "string" && service.descriptionAr) ||
            (typeof service.descriptionEn === "string" && service.descriptionEn) ||
            ""
          : (typeof service.descriptionEn === "string" && service.descriptionEn) ||
            (typeof service.descriptionAr === "string" && service.descriptionAr) ||
            "",
      image: getServiceImage(service),
    }))
    .filter((service) => service.title && service.description && service.image);
};
