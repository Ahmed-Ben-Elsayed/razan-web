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
  const settings = await payload.findGlobal({
    slug: "solutions-section",
    depth: 2,
    locale: "all",
  });
  const services = Array.isArray(settings.services) ? settings.services : [];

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
          ? service.titleAr || service.titleEn || ""
          : service.titleEn || service.titleAr || "",
      description:
        locale === "ar"
          ? service.descriptionAr || service.descriptionEn || ""
          : service.descriptionEn || service.descriptionAr || "",
      image: getServiceImage(service),
    }))
    .filter((service) => service.title && service.description && service.image);
};
