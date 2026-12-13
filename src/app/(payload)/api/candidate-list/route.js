import { GetCandidatesByService } from "@/apiServices/candidates";

export const dynamic = "force-dynamic";

const parseInteger = (params, key, fallback, min, max) => {
  const value = params.get(key);
  if (value === null) return fallback;

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= min && parsed <= max
    ? parsed
    : null;
};

const getTextFilter = (params, key) =>
  (params.get(key) || "").trim().slice(0, 100);

export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const slug = getTextFilter(params, "slug");
  const locale = params.get("locale") || "ar";
  const page = parseInteger(params, "page", 1, 1, 10000);
  const minAge = parseInteger(params, "minAge", 20, 18, 100);
  const maxAge = parseInteger(params, "maxAge", 70, 18, 100);
  const minExperience = parseInteger(params, "minExperience", 0, 0, 50);
  const maxExperience = parseInteger(params, "maxExperience", 20, 0, 50);
  const religion = params.get("religion") || "";

  if (
    !slug ||
    (locale !== "ar" && locale !== "en") ||
    page === null ||
    minAge === null ||
    maxAge === null ||
    minExperience === null ||
    maxExperience === null ||
    minAge > maxAge ||
    minExperience > maxExperience ||
    (religion && !["muslim", "christian", "other"].includes(religion))
  ) {
    return Response.json({ error: "Invalid candidate search parameters." }, { status: 400 });
  }

  const result = await GetCandidatesByService({
    slug,
    locale,
    page,
    filters: {
      profession: getTextFilter(params, "profession"),
      professionSearch: getTextFilter(params, "professionSearch"),
      nationality: getTextFilter(params, "nationality"),
      nationalitySearch: getTextFilter(params, "nationalitySearch"),
      religion,
      minAge,
      maxAge,
      minExperience,
      maxExperience,
    },
  });

  return Response.json(result, {
    headers: { "Cache-Control": "no-store" },
  });
}
