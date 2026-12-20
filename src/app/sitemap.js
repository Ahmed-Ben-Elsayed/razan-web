import config from "@payload-config";
import { getPayload } from "payload";
import { routing } from "@/i18n/routing";
import { createSlug } from "@/utils/createSlug";
import { getSiteOrigin } from "@/utils/siteUrl";

export const dynamic = "force-dynamic";

const staticRoutes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/countries", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/customer-service", changeFrequency: "monthly", priority: 0.6 },
  { path: "/feedback", changeFrequency: "monthly", priority: 0.4 },
  { path: "/review", changeFrequency: "monthly", priority: 0.4 },
  { path: "/faq", changeFrequency: "weekly", priority: 0.6 },
  { path: "/blog", changeFrequency: "daily", priority: 0.8 },
];

const hasRichTextContent = (value) =>
  Array.isArray(value?.root?.children) && value.root.children.length > 0;

const getLastModified = (value) => {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

export default async function sitemap() {
  const origin = getSiteOrigin();
  const payload = await getPayload({ config });
  const [services, posts, categories, footer, seoSettings] = await Promise.all([
    payload.find({
      collection: "services",
      depth: 0,
      limit: 0,
      pagination: false,
      select: { slug: true, updatedAt: true, seo: true },
      sort: "order",
      where: { isPublished: { equals: true } },
    }),
    payload.find({
      collection: "blog",
      depth: 0,
      limit: 0,
      pagination: false,
      select: {
        category: true,
        slugEn: true,
        titleEn: true,
        updatedAt: true,
        seo: true,
      },
    }),
    payload.find({
      collection: "category",
      depth: 0,
      limit: 0,
      pagination: false,
      select: { slugEn: true, titleEn: true },
    }),
    payload.findGlobal({
      slug: "footer",
      depth: 0,
      locale: "all",
    }),
    payload.findGlobal({
      slug: "seo",
      depth: 0,
      locale: "all",
    }),
  ]);
  const excludedPages = new Set(
    (Array.isArray(seoSettings.pageSeo) ? seoSettings.pageSeo : [])
      .filter((page) => page.indexable === "noindex" || page.indexable === false)
      .map((page) => page.pageKey),
  );
  const globalIndexable = seoSettings.indexable !== false;
  if (!globalIndexable) return [];
  const urls = [];
  const getUrl = (locale, path) =>
    new URL(`/${locale}${path}`, `${origin}/`).toString();

  const addLocalizedPath = (path, options = {}, availableLocales = routing.locales) => {
    const languages = Object.fromEntries(
      availableLocales.map((locale) => [locale, getUrl(locale, path)]),
    );

    for (const locale of availableLocales) {
      urls.push({
        url: languages[locale],
        alternates: { languages },
        ...options,
      });
    }
  };

  for (const route of staticRoutes) {
    const pageKey =
      route.path === ""
        ? "home"
        : route.path === "/customer-service"
          ? "customerService"
          : route.path.slice(1);
    if (excludedPages.has(pageKey)) continue;
    addLocalizedPath(route.path, {
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  const legalLocales = {
    "/terms": [
      ...(hasRichTextContent(footer.termsContentAr) ? ["ar"] : []),
      ...(hasRichTextContent(footer.termsContentEn) ? ["en"] : []),
    ],
    "/privacy-policy": [
      ...(hasRichTextContent(footer.privacyPolicyAr) ? ["ar"] : []),
      ...(hasRichTextContent(footer.privacyPolicyEn) ? ["en"] : []),
    ],
  };

  for (const [path, availableLocales] of Object.entries(legalLocales)) {
    const pageKey = path === "/terms" ? "terms" : "privacyPolicy";
    if (availableLocales.length && !excludedPages.has(pageKey)) {
      addLocalizedPath(path, { changeFrequency: "yearly", priority: 0.2 }, availableLocales);
    }
  }

  for (const service of services.docs) {
    if (
      !service.slug ||
      excludedPages.has("serviceDetails") ||
      service.seo?.indexable === "noindex" ||
      service.seo?.indexable === false
    ) continue;

    const lastModified = getLastModified(service.updatedAt);
    addLocalizedPath(`/services/${encodeURIComponent(service.slug)}`, {
      changeFrequency: "monthly",
      priority: 0.8,
      ...(lastModified ? { lastModified } : {}),
    });
  }

  const categoriesById = new Map(
    categories.docs.map((category) => [String(category.id), category]),
  );

  for (const post of posts.docs) {
    if (
      excludedPages.has("blogArticle") ||
      post.seo?.indexable === "noindex" ||
      post.seo?.indexable === false
    ) {
      continue;
    }
    const categoryId =
      post.category && typeof post.category === "object"
        ? post.category.id
        : post.category;
    const category = categoriesById.get(String(categoryId));
    const postSlug = post.slugEn || createSlug(post.titleEn || "");
    const categorySlug =
      category?.slugEn || createSlug(category?.titleEn || "");

    if (!postSlug || !categorySlug) continue;

    const lastModified = getLastModified(post.updatedAt);
    addLocalizedPath(
      `/blog/${encodeURIComponent(categorySlug)}/${encodeURIComponent(postSlug)}`,
      {
        changeFrequency: "monthly",
        priority: 0.6,
        ...(lastModified ? { lastModified } : {}),
      },
    );
  }

  return urls;
}
