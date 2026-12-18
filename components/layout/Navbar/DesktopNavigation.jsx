"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { isPathActive } from "./navigation";
import CountryDropdown from "./CountryDropdown";
import ServiceDropdown from "./ServiceDropdown";

export default function DesktopNavigation({
  links,
  ariaLabel,
  countries,
  services = [],
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={ariaLabel}
      className="hidden items-center gap-3 min-[1200px]:flex min-[1300px]:gap-4 xl:gap-5"
    >
      {links.map(({ key, href, label }) => {
        const isActive = isPathActive(href, pathname);
        if (key === "countries") {
          return (
            <CountryDropdown
              key={key}
              label={label}
              pageHref={href}
              countries={countries}
              isActive={isActive}
              variant="desktop"
            />
          );
        }

        if (key === "services" && services.length > 0) {
          return (
            <ServiceDropdown
              key={key}
              label={label}
              pageHref={href}
              services={services}
              isActive={isActive}
              variant="desktop"
            />
          );
        }

        return (
          <Link
            key={key}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`relative whitespace-nowrap text-[12px] min-[1100px]:text-[14px] ${
              isActive
                ? "font-bold after:absolute after:-bottom-3.5 after:inset-s-0 after:h-0.5 after:w-full after:bg-[#d4b06e]"
                : "font-medium hover:text-[#8a6942]"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
