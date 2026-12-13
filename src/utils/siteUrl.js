const normalizeOrigin = (value) => {
  const url = /^[a-z][a-z\d+.-]*:\/\//i.test(value)
    ? new URL(value)
    : new URL(`https://${value}`);

  return url.origin;
};

export function getSiteOrigin() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredUrl) return normalizeOrigin(configuredUrl);

  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelUrl) return normalizeOrigin(vercelUrl);

  if (process.env.NODE_ENV !== "production") {
    return `http://localhost:${process.env.PORT || 3000}`;
  }

  throw new Error(
    "Set NEXT_PUBLIC_SITE_URL to the public site URL to generate sitemap and robots metadata.",
  );
}
