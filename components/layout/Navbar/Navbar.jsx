import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import MobileNavigation from "./MobileNavigation";
import DesktopNavigation from "./DesktopNavigation";

const links = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "countries", href: "/countries" },
  { key: "about", href: "/about" },
  { key: "faq", href: "/faq" },
  { key: "blog", href: "/blog" },
];

const countries = [
  "sudan",
  "pakistan",
  "bangladesh",
  "ethiopia",
  "kenya",
  "philippines",
];

export async function Navbar() {
  const locale = await getLocale();
  const t = await getTranslations("Nav");
  const tHome = await getTranslations("HomePage");
  const nextLocale = locale === "ar" ? "en" : "ar";
  const mobileLinks = links.map(({ key, href }) => ({
    key,
    href,
    label: t(key),
  }));
  const countryLinks = countries.map((country) => ({
    id: country,
    label: t(`countriesList.${country}`),
    href: `/countries#${country}`,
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
        countries={countryLinks}
        ariaLabel={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
      />
        </div>

      <div className="hidden shrink-0 items-center gap-3 min-[900px]:flex" dir="ltr">
        <Link
          href="#contact"
          className="inline-flex h-8 items-center gap-1.5 rounded-[7px] bg-[#705234] px-5 text-[11px] font-semibold text-white hover:bg-[#5f452b]"
        >
          <span>{t("contact")}</span>
          <Image src="/nav/send-email.svg" alt="" width={15} height={15} />
        </Link>
        <Link
          href="/"
          locale={nextLocale}
          aria-label={tHome("switchLanguage")}
          className="inline-flex h-8 items-center gap-1 rounded-[7px] border border-[#d4b06e] px-3 text-[13px] font-semibold text-[#c39d5b]"
        >
          <Image src="/nav/language.svg" alt="" width={16} height={16} />
          <span>{nextLocale.toUpperCase()}</span>
        </Link>
      </div>

      <div className="flex items-center gap-3 min-[900px]:hidden">
        <Link
          href="/"
          locale={nextLocale}
          aria-label={tHome("switchLanguage")}
          className="inline-flex h-8.75 items-center gap-1 rounded-[7px] border border-[#d4b06e] px-2 text-[12px] font-medium text-[#c39d5b]"
        >
          <Image src="/nav/language.svg" alt="" width={16} height={16} />
          <span>{nextLocale.toUpperCase()}</span>
        </Link>
        <MobileNavigation
          links={mobileLinks}
          countries={countryLinks}
          contactLabel={t("contact")}
          menuTitle={t("menuTitle")}
          menuSubtitle={t("menuSubtitle")}
          openMenuLabel={t("openMenu")}
          closeMenuLabel={t("closeMenu")}
          locale={locale}
        />
      </div>
    </header>
  );
}
