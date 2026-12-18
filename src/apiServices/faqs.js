import config from "@payload-config";
import { getPayload } from "payload";
import { getTranslations } from "next-intl/server";

export const getFaqs = async (
  page = 1,
  categoryId = "",
  homeOnly = false,
  locale = "ar",
) => {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("FAQ page must be a positive integer.");
  }
  if (typeof categoryId !== "string") {
    throw new TypeError("FAQ category ID must be a string.");
  }
  if (typeof homeOnly !== "boolean") {
    throw new TypeError("FAQ home filter must be a boolean.");
  }
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("FAQ locale must be Arabic or English.");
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
      locale,
      fallbackLocale: false,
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
  const activeFaqWhere = {
    and: [
      { isPublished: { equals: true } },
      {
        or: [
          { isActive: { equals: true } },
          { isActive: { exists: false } },
        ],
      },
    ],
  };
  const [allCount, categoryCounts] = homeOnly
    ? [null, []]
    : await Promise.all([
        payload.count({
          collection: "faq",
          locale,
          overrideAccess: true,
          where: activeFaqWhere,
        }),
        Promise.all(
          categoryRes.docs.map(async (category) => {
            const result = await payload.count({
              collection: "faq",
              locale,
              overrideAccess: true,
              where: {
                and: [
                  ...activeFaqWhere.and,
                  { category: { equals: category.id } },
                ],
              },
            });
            return [String(category.id), result.totalDocs];
          }),
        ),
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
    categories: categoryRes.docs.map((category) => ({
      ...category,
      count:
        categoryCounts.find(([id]) => id === String(category.id))?.[1] ?? 0,
    })),
    ...(!homeOnly && { totalCount: allCount.totalDocs }),
    ...(!homeOnly && {
      page: res.page,
      totalPages: res.totalPages,
      totalDocs: res.totalDocs,
      hasPrevPage: res.hasPrevPage,
      hasNextPage: res.hasNextPage,
    }),
  };
};

export const getFaqSectionContent = async (locale, { homeOnly = false } = {}) => {
  const [faqT, faqPageT, faqData] = await Promise.all([
    getTranslations("FAQ"),
    getTranslations("FAQPage"),
    getFaqs(1, "", homeOnly, locale),
  ]);

  return {
    title: faqT("title"),
    description: faqT("description"),
    items: faqData.docs.map((faq) => ({
      id: String(faq.id),
      question: locale === "ar" ? faq.QAR : faq.QEN,
      answer: locale === "ar" ? faq.AnswerAr : faq.AnswerEn,
    })),
    emptyState: homeOnly ? faqT("emptyState") : faqPageT("emptyState"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };
};
