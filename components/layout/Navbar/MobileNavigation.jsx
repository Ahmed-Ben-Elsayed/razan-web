"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { isPathActive } from "./navigation";
import CountryDropdown from "./CountryDropdown";
import ServiceDropdown from "./ServiceDropdown";

export default function MobileNavigation({
  links,
  contactLabel,
  menuTitle,
  menuSubtitle,
  openMenuLabel,
  closeMenuLabel,
  locale,
  countries,
  services,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef(null);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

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
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label={menuTitle}
            dir={locale === "ar" ? "rtl" : "ltr"}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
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
              const isActive = isPathActive(href, pathname);
              if (key === "countries") {
                return (
                  <CountryDropdown
                    key={key}
                    label={label}
                    pageHref={href}
                    countries={countries}
                    isActive={isActive}
                    variant="mobile"
                    onSelect={() => setIsOpen(false)}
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
                    onSelect={() => setIsOpen(false)}
                  />
                );
              }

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
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
