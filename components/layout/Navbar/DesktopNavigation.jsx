"use client";

import { Link, usePathname } from "@/i18n/navigation";
import CountryDropdown from "./CountryDropdown";
import { isPathActive } from "./navigation";

export default function DesktopNavigation({ links, countries, ariaLabel }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={ariaLabel}
      className="hidden items-center gap-6 min-[900px]:flex xl:gap-9"
    >
      {links.map(({ key, href, label }) => {
        if (key === "countries") {
          return (
            <CountryDropdown
              key={key}
              label={label}
              pageHref={href}
              countries={countries}
              isActive={isPathActive(href, pathname)}
            />
          );
        }

        const isActive = isPathActive(href, pathname);
        return (
          <Link
            key={key}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`relative whitespace-nowrap text-[15px] ${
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
