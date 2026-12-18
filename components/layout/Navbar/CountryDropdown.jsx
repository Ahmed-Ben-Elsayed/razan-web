"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";

export default function CountryDropdown({
  label,
  pageHref,
  countries = [],
  isActive = false,
  variant = "desktop",
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isMobile = variant === "mobile";
  const shouldReduceMotion = useReducedMotion();
  const optionsId = `country-options-${variant}`;

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event) {
      if (!dropdownRef.current?.contains(event.target)) {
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
    <div
      ref={dropdownRef}
      className={isMobile ? "w-full" : "relative"}
    >
      <div
        className={
          isMobile
            ? `flex min-h-10 items-center rounded-lg border ps-3 pe-1 text-sm transition-colors hover:bg-[#faf8f3] ${
                isActive ? "border-[#b38b56] font-semibold" : "border-[#eee9e5]"
              }`
            : "flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium"
        }
      >
        <Link
          href={pageHref}
          onClick={onSelect}
          aria-current={isActive ? "page" : undefined}
          className={
            isMobile
              ? "flex-1"
              : `relative flex-1 ${
                  isActive
                    ? "font-bold after:absolute after:-bottom-3.5 after:inset-s-0 after:h-0.5 after:w-full after:bg-[#d4b06e]"
                    : ""
                }`
          }
        >
          {label}
        </Link>
        {countries.length > 0 && (
          <button
            type="button"
            aria-label={label}
            aria-expanded={isOpen}
            aria-controls={optionsId}
            onClick={() => setIsOpen((open) => !open)}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center"
          >
            <Image
              src="/nav/chevron-up.svg"
              alt=""
              width={16}
              height={16}
              className={`transition-transform duration-200 ${isOpen ? "" : isMobile ? "rotate-x-180" : "rotate-180"}`}
            />
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {isOpen && countries.length > 0 && (
          <motion.ul
            id={optionsId}
            key={optionsId}
            initial={
              shouldReduceMotion
                ? false
                : isMobile
                  ? { height: 0, opacity: 0 }
                  : { opacity: 0, y: -4 }
            }
            animate={
              isMobile
                ? { height: "auto", opacity: 1 }
                : { opacity: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? undefined
                : isMobile
                  ? { height: 0, opacity: 0 }
                  : { opacity: 0, y: -4 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className={
              isMobile
                ? "space-y-0.5 overflow-hidden pb-2 ps-4 pt-1"
                : "absolute inset-s-0 top-full z-30 mt-3 min-w-36 rounded-lg border border-[#eee7da] bg-white py-2 shadow-lg"
            }
          >
            {countries.map(({ id, label: countryLabel, href }) => (
              <li key={id}>
                <Link
                  href={href}
                  onClick={() => {
                    setIsOpen(false);
                    onSelect?.();
                  }}
                  className={
                    isMobile
                      ? "block rounded-lg px-3 py-1.5 text-sm text-[#777] transition-colors hover:bg-[#faf8f3] hover:text-[#705234]"
                      : "block whitespace-nowrap px-4 py-2 text-sm hover:bg-[#faf8f3]"
                  }
                >
                  {countryLabel}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
