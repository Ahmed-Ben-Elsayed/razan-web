import config from "@payload-config";
import { getPayload } from "payload";

export const defaultHomeSections = [
  "hero",
  "features",
  "solutions",
  "stats",
  "countries",
  "comments",
  "recruitmentBanner",
  "customers",
  "faq",
  "partners",
  "blog",
];

const getLocalizedValue = (value, locale) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const localizedValue = value[locale];
  return typeof localizedValue === "string" ? localizedValue : "";
};

const getMediaUrl = (value) =>
  value && typeof value === "object" && typeof value.url === "string"
    ? value.url
    : "";

const mapGroup = (value, locale) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  const normalizedValue = { ...value };
  for (const [key, item] of Object.entries(value)) {
    if (!key.endsWith("Bilingual")) continue;
    const originalKey = key.slice(0, -"Bilingual".length);
    const localizedText = getLocalizedValue(item, locale);
    const legacySuffix = locale === "ar" ? "Ar" : "En";
    const legacyText =
      normalizedValue[`${originalKey}${legacySuffix}`] ||
      getLocalizedValue(normalizedValue[originalKey], locale);
    normalizedValue[originalKey] = localizedText || legacyText || "";
    delete normalizedValue[key];
    delete normalizedValue[`${originalKey}Ar`];
    delete normalizedValue[`${originalKey}En`];
  }

  return Object.fromEntries(
    Object.entries(normalizedValue).map(([key, item]) => {
      if (key === "gallery" && Array.isArray(item)) {
        return [
          key,
          item
            .slice(0, 5)
            .map((entry) => ({
              url: getMediaUrl(entry?.image),
              alt:
                getLocalizedValue(entry?.altBilingual, locale) ||
                getLocalizedValue(entry?.alt, locale),
            }))
            .filter((entry) => entry.url),
        ];
      }

      if (key === "image" || key === "backgroundImage") {
        return [key, getMediaUrl(item)];
      }
      if (Array.isArray(item)) return [key, item];
      if (item && typeof item === "object") {
        if (Object.keys(item).length === 0) return [key, ""];
        if ("ar" in item || "en" in item) {
          return [key, getLocalizedValue(item, locale)];
        }
        return [key, mapGroup(item, locale)];
      }

      return [key, item];
    }),
  );
};

export const resolveHomeSections = (configuredSections) => {
  const configuredByKey = new Map();
  for (const item of Array.isArray(configuredSections) ? configuredSections : []) {
    if (
      item &&
      defaultHomeSections.includes(item.sectionKey) &&
      !configuredByKey.has(item.sectionKey)
    ) {
      configuredByKey.set(item.sectionKey, item);
    }
  }

  return defaultHomeSections
    .map((sectionKey, index) => {
      const configured = configuredByKey.get(sectionKey);
      const order = Number(configured?.order);
      return {
        key: sectionKey,
        enabled: configured?.enabled !== false,
        order: Number.isFinite(order) && order > 0 ? order : index + 1,
        defaultOrder: index,
      };
    })
    .filter((section) => section.enabled)
    .sort((a, b) => a.order - b.order || a.defaultOrder - b.defaultOrder)
    .map(({ key }) => key);
};

const emptyHomePage = () => ({
  sections: defaultHomeSections,
});

export const getHomePageSettings = async (locale = "ar") => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Homepage locale must be Arabic or English.");
  }

  try {
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({
      slug: "home-page",
      depth: 2,
    });

    const sectionGroups = [
      "hero",
      "features",
      "solutions",
      "stats",
      "countries",
      "comments",
      "recruitmentBanner",
      "customers",
      "faq",
      "partners",
      "blog",
    ];

    return {
      sections: resolveHomeSections(settings.sections),
      ...Object.fromEntries(
        sectionGroups.map((key) => [key, mapGroup(settings[key], locale)]),
      ),
    };
  } catch (error) {
    console.error("Unable to load homepage content settings.", error);
    return emptyHomePage();
  }
};
