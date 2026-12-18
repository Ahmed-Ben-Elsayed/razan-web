import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import MobileNavigation from "./MobileNavigation";
import DesktopNavigation from "./DesktopNavigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { GetCountries } from "@/apiServices/countries";
import { GetServices } from "@/apiServices/services";

const links = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "countries", href: "/countries" },
  { key: "customerService", href: "/customer-service" },
  { key: "feedback", href: "/feedback" },
  { key: "about", href: "/about" },
  { key: "faq", href: "/faq" },
  { key: "blog", href: "/blog" },
];

export async function Navbar() {
  const locale = await getLocale();
  const t = await getTranslations("Nav");
  const tHome = await getTranslations("HomePage");
  const [countryData, serviceData] = await Promise.all([
    GetCountries({ locale, navbarOnly: true }),
    GetServices({ locale, navbarOnly: true }),
  ]);
  const countries = countryData.map((country) => ({
    id: country.id,
    slug: country.slug,
    label: country.name,
    href: `/countries?country=${encodeURIComponent(country.slug)}#country-${encodeURIComponent(country.slug)}`,
  }));
  const services = serviceData.map((service) => ({
    id: service.id,
    label: service.title,
    href: `/services/${encodeURIComponent(service.slug)}`,
  }));
  const mobileLinks = links.map(({ key, href }) => ({
    key,
    href,
    label: t(key),
  }));
  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between bg-white px-4 text-[#242424] sm:px-8 lg:px-10">
        <div className="flex  items-center gap-15 ">

      <Link href="/" aria-label={t("logoAlt")} className="shrink-0">
        <Image
          src="/nav/logo.png"
          alt={t("logoAlt")}
          width={100}
          height={70}
          priority
          className="h-17 w-21.5 object-contain sm:w-23.5"
        />
      </Link>

      <DesktopNavigation
        links={mobileLinks}
        countries={countries}
        services={services}
        ariaLabel={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
      />
        </div>

      <div className="hidden shrink-0 items-center gap-3 min-[1200px]:flex" dir="ltr">
        <Link
          href="/contact"
          className="inline-flex h-8 items-center gap-1.5 rounded-[7px] bg-[#705234] px-5 text-[11px] font-semibold text-white hover:bg-[#5f452b]"
        >
          <span>{t("contact")}</span>
          <Image src="/nav/send-email.svg" alt="" width={15} height={15} />
        </Link>
        <LanguageSwitcher locale={locale} label={tHome("switchLanguage")} />
      </div>

      <div className="flex items-center gap-3 min-[1200px]:hidden">
        <LanguageSwitcher locale={locale} label={tHome("switchLanguage")} compact />
        <MobileNavigation
          links={mobileLinks}
          contactLabel={t("contact")}
          menuTitle={t("menuTitle")}
          menuSubtitle={t("menuSubtitle")}
          openMenuLabel={t("openMenu")}
          closeMenuLabel={t("closeMenu")}
          locale={locale}
          countries={countries}
          services={services}
        />
      </div>
    </header>
  );
}
