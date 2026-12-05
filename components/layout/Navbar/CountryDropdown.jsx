"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function CountryDropdown({
  label,
  countries,
  variant = "desktop",
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isMobile = variant === "mobile";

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
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={
          isMobile
            ? "flex min-h-10 w-full items-center justify-between rounded-lg border border-[#eee9e5] px-3 text-sm transition-colors hover:bg-[#faf8f3]"
            : "flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[13px] font-medium"
        }
      >
        <span>{label}</span>
        <Image
          src="/nav/chevron-up.svg"
          alt=""
          width={16}
          height={16}
          className={`transition-transform duration-200 ${isOpen ? "" : isMobile ? "rotate-x-180" : "rotate-180"}`}
        />
      </button>
      {isOpen && (
        <ul
          className={
            isMobile
              ? "space-y-0.5 pb-2 ps-4 pt-1"
              : "absolute inset-s-0 top-full mt-3 min-w-36 rounded-lg border border-[#eee7da] bg-white py-2 shadow-lg"
          }
        >
          {countries.map(({ id, label: countryLabel, href }) => (
            <li key={id}>
              <a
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
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
