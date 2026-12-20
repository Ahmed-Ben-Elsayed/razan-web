import { BadgeCheck, ShieldCheck, Zap } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { GetCountriesCount } from "@/apiServices/countries";
import { AnimatedCounter, ScrollReveal } from "./ScrollMotion";

const statItems = [
  { target: 24, suffix: "/7", label: "support", icon: Zap, color: "text-[#00d084]" },
  { target: 8, prefix: "+", label: "countries", icon: BadgeCheck, color: "text-[#ff4949]" },
  { target: 100, suffix: "%", label: "license", icon: ShieldCheck, color: "text-[#e5c276]" },
];

const toAsciiDigits = (value) =>
  value.replace(/[٠-٩۰-۹]/g, (digit) => {
    const arabicIndic = "٠١٢٣٤٥٦٧٨٩".indexOf(digit);
    const easternArabicIndic = "۰۱۲۳۴۵۶۷۸۹".indexOf(digit);
    return String(arabicIndic >= 0 ? arabicIndic : easternArabicIndic);
  });

const parseAnimatedValue = (value) => {
  const normalizedValue = toAsciiDigits(value.trim());
  const match = normalizedValue.match(/^(.*?)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return { displayValue: value };

  return {
    prefix: match[1],
    target: Number(match[2].replace(",", ".")),
    suffix: match[3],
  };
};

const parseCountFormat = (format) => {
  const marker = "{count}";
  const markerIndex = format.indexOf(marker);
  if (markerIndex < 0) return { displayValue: format };

  return {
    prefix: format.slice(0, markerIndex),
    suffix: format.slice(markerIndex + marker.length),
  };
};

export async function StatsBanner({ content = {} } = {}) {
  const t = await getTranslations("Stats");
  const locale = await getLocale();
  const countryCount = await GetCountriesCount();
  const legacyText = (field) => {
    const localeSuffix = locale === "ar" ? "Ar" : "En";
    const fallbackSuffix = locale === "ar" ? "En" : "Ar";
    const value = content[`${field}${localeSuffix}`] || content[`${field}${fallbackSuffix}`];
    return typeof value === "string" ? value : "";
  };
  const legacySupportValue = Number.isFinite(content.supportValue)
    ? content.supportValue
    : 24;
  const legacySupportSuffix = legacyText("supportSuffix") || "/7";
  const supportDisplay =
    typeof content.supportDisplay === "string" && content.supportDisplay.trim()
      ? content.supportDisplay
      : `${legacySupportValue}${legacySupportSuffix}`;
  const countriesFormat =
    typeof content.countriesFormat === "string" && content.countriesFormat.trim()
      ? content.countriesFormat
      : `${legacyText("countriesPrefix") || "+"}{count}${legacyText("countriesSuffix")}`;
  const stats = statItems.map((item) => {
    if (item.label === "support") {
      return {
        ...item,
        ...parseAnimatedValue(supportDisplay),
        label: content.supportLabel || t(item.label),
      };
    }
    if (item.label === "countries") {
      return {
        ...item,
        target: countryCount,
        ...parseCountFormat(countriesFormat),
        label: content.countriesLabel || t(item.label),
      };
    }
    return {
      ...item,
      target: Number.isFinite(content.licenseValue)
        ? content.licenseValue
        : item.target,
      label: content.licenseLabel || t(item.label),
    };
  });

  return (
        <section className="px-8  mb-20 sm:px-13 lg:px-15" aria-label={t("sectionLabel")}>
      <div
        className="mx-auto grid w-full max-w-7xl min-h-[150px] grid-cols-3 items-center rounded-lg bg-cover bg-center px-3 sm:px-8"
        style={{ backgroundImage: `url('${content.backgroundImage || "/shared/Container.svg"}')` }}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        {stats.map(({ target, prefix, suffix, displayValue, label, icon: Icon, color }, index) => (
          <ScrollReveal key={label} delay={index * 0.1} className="text-center" >
          <div className="text-center" dir={locale === "ar" ? "rtl" : "ltr"}>
            <div className={`flex items-center justify-center gap-1.5 text-base font-bold sm:text-3xl ${color}`}>
              <Icon size={23} strokeWidth={2} aria-hidden="true" />
              {displayValue ?? (
                <AnimatedCounter
                  target={target}
                  prefix={prefix}
                  suffix={suffix}
                  label={`${prefix ?? ""}${target}${suffix ?? ""}`}
                />
              )}
            </div>
      <p className="mt-2 text-sm font-medium text-center text-white/70 sm:text-md">{label}</p>
          </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
