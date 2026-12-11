import config from "@payload-config";
import { getPayload } from "payload";

export const getFaqs = async (page = 1, categoryId = "", homeOnly = false) => {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("FAQ page must be a positive integer.");
  }
  if (typeof categoryId !== "string") {
    throw new TypeError("FAQ category ID must be a string.");
  }
  if (typeof homeOnly !== "boolean") {
    throw new TypeError("FAQ home filter must be a boolean.");
  }

  const payload = await getPayload({ config });
  const categoriesPromise = homeOnly
    ? Promise.resolve({ docs: [] })
    : payload.find({
        collection: "faqCategory",
        depth: 0,
        limit: 1000,
        pagination: false,
      });
  const [res, categoryRes] = await Promise.all([
    payload.find({
      collection: "faq",
      depth: 0,
      where: {
        and: [
          { isPublished: { equals: true } },
          {
            or: [
              { isActive: { equals: true } },
              { isActive: { exists: false } },
            ],
          },
          ...(homeOnly ? [{ showInHome: { equals: true } }] : []),
          ...(categoryId ? [{ category: { equals: categoryId } }] : []),
        ],
      },
      ...(homeOnly
        ? { pagination: false }
        : { limit: 8, page, pagination: true }),
      sort: "-createdAt",
    }),
    categoriesPromise,
  ]);

  return {
    docs: res.docs.map((f) => ({
      id: f?.id,
      category: f?.category,
      QAR: f?.QAR,
      QEN: f?.QEN,
      AnswerAr: f?.AnswerAr,
      AnswerEn: f?.AnswerEn,
      isPublished: f?.isPublished,
      isActive: f?.isActive,
    })),
    categories: categoryRes.docs,
    ...(!homeOnly && {
      page: res.page,
      totalPages: res.totalPages,
      totalDocs: res.totalDocs,
      hasPrevPage: res.hasPrevPage,
      hasNextPage: res.hasNextPage,
    }),
  };
};
