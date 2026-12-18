import config from "@payload-config";
import { getPayload } from "payload";

const PAGE_SIZE = 10;

const getMediaUrl = (media) =>
  media && typeof media === "object" && typeof media.url === "string"
    ? media.url
    : "";

const getMediaMimeType = (media) =>
  media && typeof media === "object" && typeof media.mimeType === "string"
    ? media.mimeType
    : "";

const getLocalizedValue = (value, locale) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  return value[locale] || value.ar || value.en || "";
};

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
  const countryId = filters.countryId || filters.nationality;
  if (countryId) {
    clauses.push({ country: { equals: countryId } });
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
  const country =
    candidate.country && typeof candidate.country === "object"
      ? candidate.country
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
    name: isArabic
      ? candidate.nameAr?.trim() || candidate.nameEn?.trim() || ""
      : candidate.nameEn?.trim() || candidate.nameAr?.trim() || "",
    job: isArabic ? candidate.jobAr || "" : candidate.jobEn || "",
    listingType: candidate.listingType === "rental" ? "rental" : "recruitment",
    nationality: getLocalizedValue(
      isArabic ? country?.nameAr : country?.nameEn,
      locale,
    ),
    countryId: country ? String(country.id) : "",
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
  if (!service || service.includeCandidates !== true) return getEmptyPage(page);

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
  if (!service || service.includeCandidates !== true) {
    return { professions: [], nationalities: [] };
  }

  const result = await payload.find({
    collection: "candidates",
    depth: 1,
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
      country: true,
    },
  });

  const isArabic = locale === "ar";
  const uniqueSorted = (values) =>
    [...new Map(values.filter((value) => value.value && value.label).map((value) => [
      value.value,
      value,
    ])).values()].sort((a, b) => a.label.localeCompare(b.label, locale));

  return {
    professions: [...new Set(
      result.docs
        .map((candidate) => (isArabic ? candidate.jobAr : candidate.jobEn))
        .filter(Boolean),
    )].sort((a, b) => a.localeCompare(b, locale)),
    nationalities: uniqueSorted(
      result.docs.map((candidate) => {
        const country =
          candidate.country && typeof candidate.country === "object"
            ? candidate.country
            : null;
        return {
          value: country ? String(country.id) : "",
          label: getLocalizedValue(
            isArabic ? country?.nameAr : country?.nameEn,
            locale,
          ),
        };
      }),
    ),
  };
};

export const GetCandidatesByCountry = async ({
  countryId,
  locale = "ar",
  page = 1,
  filters = {},
} = {}) => {
  if (!countryId) return getEmptyPage(page);
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Candidate locale must be Arabic or English.");
  }
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new RangeError("Candidate page must be a positive integer.");
  }

  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "candidates",
    depth: 2,
    locale,
    where: {
      and: [
        { isPublished: { equals: true } },
        { country: { equals: countryId } },
      ],
    },
    limit: 1000,
    pagination: false,
    sort: "order",
  });

  const isArabic = locale === "ar";
  const profession = filters.profession?.trim();
  const professionSearch = filters.professionSearch?.trim().toLocaleLowerCase(locale);
  const serviceId = filters.serviceId;
  const candidates = result.docs.filter((candidate) => {
    const job = isArabic ? candidate.jobAr : candidate.jobEn;
    const service =
      candidate.service && typeof candidate.service === "object"
        ? candidate.service
        : null;

    return (
      (!profession || job === profession) &&
      (!professionSearch ||
        job?.toLocaleLowerCase(locale).includes(professionSearch)) &&
      (!serviceId || String(service?.id || "") === serviceId) &&
      (!filters.religion || candidate.religion === filters.religion) &&
      candidate.age >= (filters.minAge ?? 20) &&
      candidate.age <= (filters.maxAge ?? 70) &&
      candidate.experience >= (filters.minExperience ?? 0) &&
      candidate.experience <= (filters.maxExperience ?? 20)
    );
  });
  const totalDocs = candidates.length;
  const totalPages = Math.ceil(totalDocs / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(totalPages, 1));
  const docs = candidates.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const uniqueSorted = (values) =>
    [...new Map(
      values
        .filter((value) => value.value && value.label)
        .map((value) => [value.value, value]),
    ).values()].sort((a, b) => a.label.localeCompare(b.label, locale));
  const filterOptions = {
    professions: [...new Set(
      result.docs
        .map((candidate) => (isArabic ? candidate.jobAr : candidate.jobEn))
        .filter(Boolean),
    )].sort((a, b) => a.localeCompare(b, locale)),
    nationalities: uniqueSorted(
      result.docs.map((candidate) => {
        const country =
          candidate.country && typeof candidate.country === "object"
            ? candidate.country
            : null;
        return {
          value: country ? String(country.id) : "",
          label: getLocalizedValue(
            isArabic ? country?.nameAr : country?.nameEn,
            locale,
          ),
        };
      }),
    ),
    services: uniqueSorted(
      result.docs.map((candidate) => {
        const service =
          candidate.service && typeof candidate.service === "object"
            ? candidate.service
            : null;
        return {
          value: service ? String(service.id) : "",
          label: getLocalizedValue(
            isArabic ? service?.titleAr : service?.titleEn,
            locale,
          ),
        };
      }),
    ),
  };

  return {
    docs: docs.map((candidate) => mapCandidate(candidate, locale)),
    page: currentPage,
    limit: PAGE_SIZE,
    totalPages,
    totalDocs,
    hasPrevPage: currentPage > 1,
    hasNextPage: currentPage < totalPages,
    filterOptions,
  };
};
