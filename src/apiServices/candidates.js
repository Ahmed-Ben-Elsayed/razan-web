import config from "@payload-config";
import { getPayload } from "payload";

const PAGE_SIZE = 3;

const getMediaUrl = (media) =>
  media && typeof media === "object" && typeof media.url === "string"
    ? media.url
    : "";

const getMediaFilename = (media) =>
  media && typeof media === "object" && typeof media.filename === "string"
    ? media.filename
    : "";

const getMediaMimeType = (media) =>
  media && typeof media === "object" && typeof media.mimeType === "string"
    ? media.mimeType
    : "";

const getEmptyPage = (page = 1) => ({
  docs: [],
  page,
  limit: PAGE_SIZE,
  totalPages: 0,
  totalDocs: 0,
  hasPrevPage: false,
  hasNextPage: false,
});

const getService = async (payload, slug) => {
  const result = await payload.find({
    collection: "services",
    depth: 0,
    locale: "all",
    where: {
      and: [
        { slug: { equals: slug } },
        { isPublished: { equals: true } },
      ],
    },
    limit: 1,
    pagination: false,
  });

  return result.docs[0] || null;
};

const getCandidateWhere = ({
  serviceId,
  filters = {},
  locale,
  includeRanges = true,
}) => {
  const isArabic = locale === "ar";
  const jobField = isArabic ? "jobAr" : "jobEn";
  const nationalityField = isArabic ? "nationalityAr" : "nationalityEn";
  const clauses = [
    { isPublished: { equals: true } },
    { service: { equals: serviceId } },
  ];

  if (filters.profession) {
    clauses.push({ [jobField]: { equals: filters.profession } });
  }
  if (filters.professionSearch) {
    clauses.push({ [jobField]: { contains: filters.professionSearch } });
  }
  if (filters.nationality) {
    clauses.push({ [nationalityField]: { equals: filters.nationality } });
  }
  if (filters.nationalitySearch) {
    clauses.push({
      [nationalityField]: { contains: filters.nationalitySearch },
    });
  }
  if (["muslim", "christian", "other"].includes(filters.religion)) {
    clauses.push({ religion: { equals: filters.religion } });
  }

  if (includeRanges) {
    clauses.push(
      { age: { greater_than_equal: filters.minAge ?? 20 } },
      { age: { less_than_equal: filters.maxAge ?? 70 } },
      { experience: { greater_than_equal: filters.minExperience ?? 0 } },
      { experience: { less_than_equal: filters.maxExperience ?? 20 } },
    );
  }

  return { and: clauses };
};

const mapCandidate = (candidate, locale) => {
  const isArabic = locale === "ar";
  const service =
    candidate.service && typeof candidate.service === "object"
      ? candidate.service
      : null;
  const videoFileUrl = getMediaUrl(candidate.video);
  const videoLinkUrl =
    typeof candidate.videoUrl === "string" ? candidate.videoUrl : "";
  const videoUrl =
    candidate.videoSourceType === "url"
      ? videoLinkUrl || videoFileUrl
      : videoFileUrl || videoLinkUrl;
  const usesVideoFile = videoUrl === videoFileUrl && Boolean(videoFileUrl);

  return {
    id: String(candidate.id),
    name: isArabic ? candidate.nameAr || "" : candidate.nameEn || "",
    job: isArabic ? candidate.jobAr || "" : candidate.jobEn || "",
    nationality: isArabic
      ? candidate.nationalityAr || ""
      : candidate.nationalityEn || "",
    religion:
      candidate.religion === "muslim"
        ? isArabic
          ? "مسلم"
          : "Muslim"
        : candidate.religion === "christian"
          ? isArabic
            ? "مسيحي"
            : "Christian"
          : isArabic
            ? "أخرى"
            : "Other",
    socialStatus: isArabic
      ? candidate.socialStatusAr
      : candidate.socialStatusEn,
    age: candidate.age,
    experience: candidate.experience,
    price: candidate.recruitmentCost,
    images: (Array.isArray(candidate.images) ? candidate.images : [])
      .map(getMediaUrl)
      .filter(Boolean),
    serviceSlug: service?.slug || "",
    serviceName: isArabic ? service?.titleAr || "" : service?.titleEn || "",
    videoUrl,
    videoMimeType: usesVideoFile ? getMediaMimeType(candidate.video) : "",
    cvUrl: getMediaUrl(candidate.cv),
    cvFilename: getMediaFilename(candidate.cv),
  };
};

export const GetCandidatesByService = async ({
  slug,
  locale = "ar",
  page = 1,
  filters = {},
} = {}) => {
  if (!slug) return getEmptyPage(page);
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Candidate locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const service = await getService(payload, slug);
  if (!service) return getEmptyPage(page);

  const result = await payload.find({
    collection: "candidates",
    depth: 2,
    locale,
    where: getCandidateWhere({ serviceId: service.id, filters, locale }),
    limit: PAGE_SIZE,
    page,
    pagination: true,
    sort: "order",
  });

  return {
    docs: result.docs.map((candidate) => mapCandidate(candidate, locale)),
    page: result.page || page,
    limit: result.limit,
    totalPages: result.totalPages,
    totalDocs: result.totalDocs,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
  };
};

export const GetCandidateFilterOptions = async ({ slug, locale = "ar" } = {}) => {
  if (!slug) return { professions: [], nationalities: [] };
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Candidate locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const service = await getService(payload, slug);
  if (!service) return { professions: [], nationalities: [] };

  const result = await payload.find({
    collection: "candidates",
    depth: 0,
    locale,
    where: getCandidateWhere({
      serviceId: service.id,
      locale,
      includeRanges: false,
    }),
    limit: 500,
    pagination: false,
    select: {
      jobAr: true,
      jobEn: true,
      nationalityAr: true,
      nationalityEn: true,
    },
  });

  const isArabic = locale === "ar";
  const uniqueSorted = (values) =>
    [...new Set(values.filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, locale),
    );

  return {
    professions: uniqueSorted(
      result.docs.map((candidate) =>
        isArabic ? candidate.jobAr : candidate.jobEn,
      ),
    ),
    nationalities: uniqueSorted(
      result.docs.map((candidate) =>
        isArabic ? candidate.nationalityAr : candidate.nationalityEn,
      ),
    ),
  };
};
