import config from "@payload-config";
import { getPayload } from "payload";
import { createSlug } from "../utils/createSlug.js";

const getText = (value) => (typeof value === "string" ? value : "");

const getRequiredText = (value, field, postId) => {
  const text = getText(value);
  if (!text.trim()) {
    throw new Error(`Blog post ${postId} is missing required field "${field}".`);
  }
  return text;
};

const getWordCount = (value) => {
  if (Array.isArray(value)) {
    return value.reduce((total, item) => total + getWordCount(item), 0);
  }
  if (!value || typeof value !== "object") return 0;
  if (typeof value.text === "string") {
    return value.text.trim().split(/\s+/).filter(Boolean).length;
  }
  return Object.values(value).reduce(
    (total, item) => total + getWordCount(item),
    0,
  );
};

const getNodeText = (node) => {
  if (!node || typeof node !== "object") return "";
  if (typeof node.text === "string") return node.text;
  return Array.isArray(node.children)
    ? node.children.map(getNodeText).join("")
    : "";
};

const getHeadings = (richText) => {
  const headings = [];
  const visit = (nodes) => {
    if (!Array.isArray(nodes)) return;

    for (const node of nodes) {
      if (
        node?.type === "heading" &&
        /^h[2-6]$/.test(node.tag)
      ) {
        headings.push({
          title: getNodeText(node).trim(),
          id: `section-${headings.length + 1}`,
        });
      }

      visit(node?.children);
    }
  };

  visit(richText?.root?.children);
  return headings;
};

const mapPost = (post, locale) => {
  const isArabic = locale === "ar";
  const title = getRequiredText(
    isArabic ? post.titleAr : post.titleEn,
    isArabic ? "titleAr" : "titleEn",
    post.id,
  );
  const slugTitle = getRequiredText(post.titleEn, "titleEn", post.id);
  const slug = getRequiredText(
    getText(post.slugEn) || createSlug(slugTitle),
    "slugEn",
    post.id,
  );
  const category = post.category;
  const categoryId =
    category && typeof category === "object" ? category.id : category;
  if (categoryId === null || categoryId === undefined || categoryId === "") {
    throw new Error(`Blog post ${post.id} is missing its required category.`);
  }
  const categoryTitle = getRequiredText(
    isArabic ? category?.titleAr : category?.titleEn,
    isArabic ? "category.titleAr" : "category.titleEn",
    post.id,
  );
  const categorySlugTitle = getRequiredText(
    category?.titleEn,
    "category.titleEn",
    post.id,
  );
  const categoryLabel = categoryTitle;
  const categorySlug = getRequiredText(
    getText(category?.slugEn) || createSlug(categorySlugTitle),
    "category.slugEn",
    post.id,
  );
  const richText = isArabic ? post.contentAr : post.contentEn;
  const wordCount = getWordCount(richText);
  const minutesToRead = wordCount ? Math.ceil(wordCount / 200) : 0;
  const dateTime = post.createdAt;

  return {
    id: String(post.id),
    slug,
    title,
    description: getText(isArabic ? post.descAr : post.descEn),
    image:
      post.img &&
      typeof post.img === "object" &&
      typeof post.img.url === "string"
        ? post.img.url
        : null,
    imageAlt: title,
    dateTime,
    date: dateTime
      ? new Date(dateTime).toLocaleDateString(locale, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "",
    readTime:
      minutesToRead > 0
        ? locale === "ar"
          ? `${minutesToRead} دقائق قراءة`
          : `${minutesToRead} min read`
        : "",
    category: String(categoryId),
    categoryLabel,
    categorySlug,
    isFeature: post.isFeature === true,
    content: richText,
    sections: getHeadings(richText),
  };
};

export const getBlogPosts = async (
  locale,
  {
    limit = 9,
    page = 1,
    homeOnly = false,
    search = "",
    categoryId = "",
    excludeFeatured = false,
  } = {},
) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Blog locale must be Arabic or English.");
  }
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError("Blog limit must be a positive integer.");
  }
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("Blog page must be a positive integer.");
  }
  if (typeof homeOnly !== "boolean") {
    throw new TypeError("Blog home filter must be a boolean.");
  }
  if (typeof search !== "string" || typeof categoryId !== "string") {
    throw new TypeError("Blog search and category filters must be strings.");
  }
  if (typeof excludeFeatured !== "boolean") {
    throw new TypeError("Blog featured filter must be a boolean.");
  }

  const where = [];
  const normalizedSearch = search.trim();
  if (normalizedSearch) {
    const [titleField, descriptionField] =
      locale === "ar" ? ["titleAr", "descAr"] : ["titleEn", "descEn"];
    where.push({
      or: [
        { [titleField]: { like: normalizedSearch } },
        { [descriptionField]: { like: normalizedSearch } },
      ],
    });
  }
  if (categoryId) {
    where.push({ category: { equals: categoryId } });
  }
  if (homeOnly) {
    where.push({ showInHome: { equals: true } });
  }
  if (excludeFeatured) {
    where.push({ isFeature: { not_equals: true } });
  }

  const payload = await getPayload({ config });
  let result = await payload.find({
    collection: "blog",
    depth: 1,
    limit,
    page,
    pagination: !homeOnly,
    sort: "-createdAt",
    ...(where.length ? { where: { and: where } } : {}),
  });

  const maxPage = Math.max(1, result.totalPages || 1);
  if (!homeOnly && page > maxPage) {
    result = await payload.find({
      collection: "blog",
      depth: 1,
      limit,
      page: maxPage,
      pagination: true,
      sort: "-createdAt",
      ...(where.length ? { where: { and: where } } : {}),
    });
  }

  return {
    articles: result.docs.map((post) => mapPost(post, locale)),
    page: result.page ?? Math.min(page, maxPage),
    totalPages: result.totalPages || 1,
    totalDocs: result.totalDocs,
  };
};

export const getFeaturedBlogPost = async (locale) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Blog locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "blog",
    depth: 1,
    limit: 1,
    pagination: false,
    where: { isFeature: { equals: true } },
  });

  return result.docs[0] ? mapPost(result.docs[0], locale) : null;
};

export const getBlogPost = async (locale, categorySlug, slug) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Blog locale must be Arabic or English.");
  }
  if (typeof categorySlug !== "string" || !categorySlug) {
    throw new TypeError("Blog category slug must be a non-empty string.");
  }
  if (typeof slug !== "string" || !slug) {
    throw new TypeError("Blog slug must be a non-empty string.");
  }

  const payload = await getPayload({ config });
  const slugField = "slugEn";
  const result = await payload.find({
    collection: "blog",
    depth: 1,
    limit: 1,
    pagination: false,
    where: {
      [slugField]: { equals: slug },
    },
  });

  let post = result.docs[0];
  if (!post) {
    const legacyPosts = await payload.find({
      collection: "blog",
      depth: 1,
      limit: 1000,
      pagination: false,
    });

    return (
      legacyPosts.docs
        .map((candidate) => mapPost(candidate, locale))
        .find(
          (candidate) =>
            candidate.slug === slug && candidate.categorySlug === categorySlug,
        ) ?? null
    );
  }

  const mappedPost = mapPost(post, locale);
  return mappedPost.categorySlug === categorySlug ? mappedPost : null;
};

export const getBlogCategories = async (locale) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Blog locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "category",
    depth: 0,
    limit: 1000,
    pagination: false,
    sort: locale === "ar" ? "titleAr" : "titleEn",
  });

  return result.docs.map((category) => ({
    id: String(category.id),
    label: getRequiredText(
      locale === "ar" ? category.titleAr : category.titleEn,
      locale === "ar" ? "titleAr" : "titleEn",
      category.id,
    ),
  }));
};
