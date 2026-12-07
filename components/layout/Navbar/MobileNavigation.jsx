"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, X } from "lucide-react";
import CountryDropdown from "./CountryDropdown";
import { Link, usePathname } from "@/i18n/navigation";
import { isPathActive } from "./navigation";

export default function MobileNavigation({
  links,
  countries,
  contactLabel,
  menuTitle,
  menuSubtitle,
  openMenuLabel,
  closeMenuLabel,
  locale,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event) {
      if (!navigationRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={navigationRef} className="relative">
      <button
        type="button"
        aria-label={isOpen ? closeMenuLabel : openMenuLabel}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-10 items-center justify-center"
      >
        <Image
          src={isOpen ? "/nav/close.svg" : "/nav/menu.svg"}
          alt=""
          width={isOpen ? 20 : 28}
          height={isOpen ? 20 : 28}
        />
      </button>
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label={menuTitle}
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="fixed inset-0 z-[60] flex h-[100dvh] w-full flex-col overflow-y-auto bg-white px-4 pb-6 pt-6 text-[#171411] sm:px-6"
        >
          <div className="mb-4 flex items-start justify-between border-b border-[#eee9e5] pb-4">
            <div className="text-start">
              <p className="text-base font-bold">{menuTitle}</p>
              <p className="mt-1 text-xs text-[#777]">{menuSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={closeMenuLabel}
              className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#eee9e5] text-[#c99f58] transition-colors hover:bg-[#faf8f3]"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-1 flex-col gap-2">
            {links.map(({ key, href, label }) => {
              if (key === "countries") {
                return (
                  <CountryDropdown
                    key={key}
                    label={label}
                    pageHref={href}
                    countries={countries}
                    isActive={isPathActive(href, pathname)}
                    variant="mobile"
                    onSelect={() => setIsOpen(false)}
                  />
                );
              }

              const isActive = isPathActive(href, pathname);

              return (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-10 items-center justify-between rounded-lg border px-3 text-sm transition-colors hover:bg-[#faf8f3] ${isActive ? "border-[#b38b56] font-semibold" : "border-[#eee9e5]"}`}
                >
                  <span>{label}</span>
                  <ChevronLeft size={16} className="text-[#d4ad67] ltr:rotate-x-180" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
          <Link 
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#705234] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#5f452b]"
          >
            <span>{contactLabel}</span>
            <Image src="/nav/send-email.svg" alt="" width={15} height={15} />
          </Link>
        </nav>
      )}
    </div>
  );
}
