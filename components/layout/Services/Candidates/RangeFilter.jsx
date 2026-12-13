"use client";

import { useState } from "react";
import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function RangeFilter({ title, min, max, value, onChange, unit }) {
  const [open, setOpen] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const update = (index, nextValue) => {
    const next = [...value];
    next[index] = Number(nextValue);
    if (next[0] > next[1]) next[index === 0 ? 0 : 1] = next[index === 0 ? 1 : 0];
    onChange(next);
  };

  return (
    <fieldset className="border-b border-[#eee5da] py-3">
      <legend className="w-full">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold"
        >
          <span>{title}</span>
          <ChevronUp
            size={14}
            className={`text-[#d2ad6c] transition-transform ${open ? "" : "rotate-180"}`}
          />
        </button>
      </legend>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="range-filter"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={
              shouldReduceMotion ? undefined : { height: 0, opacity: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.18,
              ease: "easeOut",
            }}
            className="overflow-hidden"
          >
            <div className="relative mt-4 h-2 rounded-full bg-[#d2ad6c]" dir="ltr">
              <div
                className="absolute inset-y-0 rounded-full bg-[#765a3e]"
                style={{
                  left: `${((value[0] - min) / (max - min)) * 100}%`,
                  right: `${100 - ((value[1] - min) / (max - min)) * 100}%`,
                }}
              />
              {[0, 1].map((index) => (
                <input
                  key={index}
                  type="range"
                  min={min}
                  max={max}
                  value={value[index]}
                  onChange={(event) => update(index, event.target.value)}
                  aria-label={`${title} ${index === 0 ? "minimum" : "maximum"}`}
                  className="candidate-range"
                />
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[11px]" dir="ltr">
              <span>
                {value[0]} {unit}
              </span>
              <span>
                {value[1]} {unit}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </fieldset>
  );
}
