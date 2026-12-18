import { getSiteOrigin } from "@/utils/siteUrl";
import { getSeoSettings } from "@/apiServices/seo";

export const dynamic = "force-dynamic";

export default async function robots() {
  const origin = getSiteOrigin();
  const seo = await getSeoSettings();

  return {
    rules: {
      userAgent: "*",
      ...(seo.allowIndexing
        ? { allow: "/", disallow: ["/admin", "/api"] }
        : { disallow: "/" }),
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
