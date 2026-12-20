import { getSiteOrigin } from "@/utils/siteUrl";

export const dynamic = "force-dynamic";

export default function robots() {
  const origin = getSiteOrigin();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api"],
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
