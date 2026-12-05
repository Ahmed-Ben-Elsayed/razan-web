"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe2,
  Home,
  Play,
  UsersRound,
  UserRound,
  UserRoundPlus,
} from "lucide-react";

export default function WorkerCard({ worker, locale }) {
  const [imageIndex, setImageIndex] = useState(0);
  const english = locale === "en";
  const move = (step) =>
    setImageIndex(
      (current) =>
        (current + step + worker.images.length) % worker.images.length,
    );
  const details = [
    [english ? "Religion" : "الديانة", worker.religion, UserRound],
    [english ? "Nationality" : "الجنسية", worker.nationality, Globe2],
    [
      english ? "Social status" : "الحالة الاجتماعية",
      worker.socialStatus,
      UsersRound,
    ],
    [
      english ? "Age" : "العمر",
      `${worker.age} ${english ? "years" : "عام"}`,
      UserRound,
    ],
    [
      english ? "Experience" : "الخبرة",
      `${worker.experience} ${english ? "years" : "سنوات"}`,
      BriefcaseBusiness,
    ],
    [
      english ? "Recruitment cost" : "سعر الاستقدام",
      `${worker.price} ${english ? "SAR" : "ر.س"}`,
      UserRoundPlus,
    ],
  ];

  return (
    <article
      className="grid gap-4 rounded-xl border border-[#eee9e5] bg-white p-3 shadow-[0_2px_5px_rgba(23,20,17,0.08)] sm:grid-cols-[140px_minmax(0,1fr)] lg:grid-cols-[minmax(190px,227px)_minmax(0,1fr)] lg:gap-6"
      dir="ltr"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#f6f3ef]">
        <Image
          src={worker.images[imageIndex]}
          alt={worker.name}
          fill
          sizes="227px"
          className="object-cover"
        />
        <span className="absolute start-2 top-2 rounded bg-white/90 p-1.5 text-[#765a3e]">
          <Home size={15} />
        </span>
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={english ? "Previous photo" : "الصورة السابقة"}
          className="absolute start-2 top-1/2 cursor-pointer rounded-full bg-white/50 p-1 text-white"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label={english ? "Next photo" : "الصورة التالية"}
          className="absolute end-2 top-1/2 cursor-pointer rounded-full bg-white/50 p-1 text-white"
        >
          <ChevronRight size={16} />
        </button>
        <div
          className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5"
          aria-label={`${imageIndex + 1}/${worker.images.length}`}
        >
          {worker.images.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setImageIndex(index)}
              aria-label={`${english ? "Photo" : "الصورة"} ${index + 1}`}
              className={`size-1.5 rounded-full ${index === imageIndex ? "bg-[#d2ae6d]" : "bg-white/80"}`}
            />
          ))}
        </div>
      </div>
      <div
        className="flex min-w-0 flex-col justify-between py-1 text-start"
        dir={english ? "ltr" : "rtl"}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-bold text-[#171411]">{worker.job}</h2>
            <p className="text-sm font-semibold text-[#181818]/70">
              {worker.name}
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 text-xs text-[#85817b]">
            {details.map(([label, value, Icon]) => (
              <div key={label} className="flex items-center gap-2">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#dfc69d] text-[#cba45f]">
                  {Icon ? (
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  ) : (
                    <Image
                      src="/services/figma/icons/worker-detail.svg"
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={18}
                      className="size-6 object-contain"
                    />
                  )}
                </span>
                <span>
                  {label}
                  <strong className="mt-0.5 block text-[#333]">{value}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 border-t border-[#f1eeea] pt-3 text-xs">
          <div className="flex items-center justify-between gap-3" dir="ltr">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#765a3e]"
            >
              {english ? "Play video" : "تشغيل الفيديو"}
              <Play size={13} fill="currentColor" />
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-md bg-[#765a3e] px-5 py-2.5 font-semibold text-white"
            >
              <ChevronLeft size={14} className="ms-2 inline" />
              {english ? "Choose" : "احجز الآن"}
            </button>
          </div>
          <div
            className="mt-3 flex items-center justify-between gap-3 border-t border-[#f1eeea] pt-3"
            dir="ltr"
          >
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#765a3e]"
            >
              {english ? "Download CV" : "تنزيل السيرة الذاتية"}
              <Download size={14} />
            </button>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#765a3e]"
            >
              <ChevronLeft size={14} />
              {english ? "View CV" : "عرض السيرة الذاتية"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
