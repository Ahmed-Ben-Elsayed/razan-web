"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";

export default function ServiceDropdown({
  label,
  pageHref,
  services,
  isActive = false,
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const optionsId = "mobile-service-options";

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
    <div ref={dropdownRef} className="w-full">
      <div
        className={`flex min-h-10 items-center rounded-lg border ps-3 pe-1 text-sm transition-colors hover:bg-[#faf8f3] ${
          isActive ? "border-[#b38b56] font-semibold" : "border-[#eee9e5]"
        }`}
      >
        <Link
          href={pageHref}
          onClick={onSelect}
          aria-current={isActive ? "page" : undefined}
          className="flex-1"
        >
          {label}
        </Link>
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
            className={`transition-transform duration-200 ${
              isOpen ? "" : "rotate-x-180"
            }`}
          />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.ul
            id={optionsId}
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="space-y-0.5 overflow-hidden pb-2 ps-4 pt-1"
          >
            {services.map(({ id, label: serviceLabel, href }) => (
              <li key={id}>
                <Link
                  href={href}
                  onClick={onSelect}
                  className="block rounded-lg px-3 py-1.5 text-sm text-[#777] transition-colors hover:bg-[#faf8f3] hover:text-[#705234]"
                >
                  {serviceLabel}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
