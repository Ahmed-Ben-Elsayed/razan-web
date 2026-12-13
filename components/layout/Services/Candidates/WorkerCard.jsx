"use client";

import Image from "next/image";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BriefcaseBusiness,
  Car,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Globe2,
  HardHat,
  HeartHandshake,
  Home,
  Play,
  UsersRound,
  UserRound,
  UserRoundPlus,
} from "lucide-react";

const serviceIcons = {
  "domestic-workers": Home,
  "professional-workers": HardHat,
  "transport-and-rental": Car,
  "business-staffing": BriefcaseBusiness,
  "elderly-and-child-care": HeartHandshake,
};

const getSafeVideoUrl = (value) => {
  if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : "";
  } catch {
    return "";
  }
};

const getDownloadUrl = (value) => {
  try {
    const url = new URL(value);
    if (url.hostname.endsWith(".blob.vercel-storage.com")) {
      url.searchParams.set("download", "1");
    }
    return url.href;
  } catch {
    return value;
  }
};

const getVideoEmbedUrl = (value) => {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase().replace(/^www\./, "");

    if (hostname === "youtu.be") {
      const videoId = url.pathname.split("/").filter(Boolean)[0];
      return videoId
        ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
        : "";
    }

    if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      const videoId =
        url.searchParams.get("v") ||
        url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
      return videoId
        ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
        : "";
    }

    if (hostname === "vimeo.com" || hostname === "player.vimeo.com") {
      const videoId = url.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
      return videoId
        ? `https://player.vimeo.com/video/${encodeURIComponent(videoId)}`
        : "";
    }
  } catch {
    return "";
  }

  return "";
};

export default function WorkerCard({ worker, locale }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const english = locale === "en";
  const ServiceIcon = serviceIcons[worker.serviceSlug] || BriefcaseBusiness;
  const serviceLabel =
    worker.serviceName || (english ? "Service" : "الخدمة");
  const videoUrl = getSafeVideoUrl(worker.videoUrl);
  const videoEmbedUrl = videoUrl ? getVideoEmbedUrl(videoUrl) : "";
  const cvDownloadUrl = worker.cvUrl ? getDownloadUrl(worker.cvUrl) : "";
  const bookingQuery = new URLSearchParams();
  if (worker.name) bookingQuery.set("candidate", worker.name.slice(0, 120));
  if (worker.job) bookingQuery.set("job", worker.job.slice(0, 120));
  if (worker.serviceName) {
    bookingQuery.set("service", worker.serviceName.slice(0, 120));
  }
  const bookingHref = `/contact?${bookingQuery.toString()}`;
  const isDirectVideoFile =
    worker.videoMimeType?.startsWith("video/") ||
    /\.(mp4|m4v|webm|ogg|mov)(?:$|[?#])/i.test(videoUrl);
  const images =
    Array.isArray(worker.images) && worker.images.length
      ? worker.images
      : [];
  const move = (step) =>
    images.length > 0 &&
    setImageIndex(
      (current) =>
        (current + step + images.length) % images.length,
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
    <motion.article
      className="grid gap-4 rounded-xl border border-[#eee9e5] bg-white p-3 shadow-[0_2px_5px_rgba(23,20,17,0.08)] sm:grid-cols-[140px_minmax(0,1fr)] lg:grid-cols-[minmax(190px,227px)_minmax(0,1fr)] lg:gap-6"
      dir="ltr"
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.22,
        ease: "easeOut",
      }}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-[#f6f3ef]">
        {images.length > 0 ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={images[imageIndex]}
              className="absolute inset-0"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.24,
                ease: "easeOut",
              }}
            >
              <Image
                src={images[imageIndex]}
                alt={worker.name}
                fill
                sizes="227px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#85817b]">
            {english ? "No image" : "لا توجد صورة"}
          </div>
        )}
        <span
          className="absolute start-2 top-2 rounded bg-white/90 p-1.5 text-[#765a3e]"
          role="img"
          aria-label={serviceLabel}
          title={serviceLabel}
        >
          <ServiceIcon size={15} aria-hidden="true" />
        </span>
        {images.length > 1 ? <button
          type="button"
          onClick={() => move(-1)}
          aria-label={english ? "Previous photo" : "الصورة السابقة"}
          className="absolute start-2 top-1/2 cursor-pointer rounded-full bg-white/50 p-1 text-white"
        >
          <ChevronLeft size={16} />
        </button> : null}
        {images.length > 1 ? <button
          type="button"
          onClick={() => move(1)}
          aria-label={english ? "Next photo" : "الصورة التالية"}
          className="absolute end-2 top-1/2 cursor-pointer rounded-full bg-white/50 p-1 text-white"
        >
          <ChevronRight size={16} />
        </button> : null}
        <div
          className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5"
          aria-label={`${imageIndex + 1}/${images.length}`}
        >
          {images.map((_, index) => (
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
            {videoUrl ? (
              <button
                type="button"
                onClick={() => setVideoOpen((open) => !open)}
                aria-expanded={videoOpen}
                aria-controls={`candidate-video-${worker.id}`}
                className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#765a3e]"
              >
                {english
                  ? videoOpen
                    ? "Hide video"
                    : "View video"
                  : videoOpen
                    ? "إخفاء الفيديو"
                    : "عرض الفيديو"}
                <Play size={13} fill="currentColor" />
              </button>
            ) : (
              <span className="text-[#85817b]">
                {english ? "No video available" : "لا يوجد فيديو"}
              </span>
            )}
            <Link
              href={bookingHref}
              className="inline-flex cursor-pointer items-center rounded-md bg-[#765a3e] px-5 py-2.5 font-semibold text-white"
            >
              <ChevronLeft size={14} className="ms-2 inline" />
              {english ? "Choose" : "احجز الآن"}
            </Link>
          </div>
          {videoOpen ? (
            <div
              id={`candidate-video-${worker.id}`}
              className="mt-3 overflow-hidden rounded-md bg-black"
            >
              {videoEmbedUrl ? (
                <iframe
                  src={videoEmbedUrl}
                  title={english ? `${worker.name} video` : `فيديو ${worker.name}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              ) : isDirectVideoFile ? (
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  className="max-h-96 w-full"
                >
                  {english
                    ? "Your browser does not support video playback."
                    : "متصفحك لا يدعم تشغيل الفيديو."}
                </video>
              ) : (
                <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 text-center text-sm font-semibold text-white underline"
                >
                  {english ? "Open video link" : "فتح رابط الفيديو"}
                </a>
              )}
            </div>
          ) : null}
          <div
            className="mt-3 flex items-center justify-between gap-3 border-t border-[#f1eeea] pt-3"
            dir="ltr"
          >
            {worker.cvUrl ? (
              <>
                <a
                  href={cvDownloadUrl}
                  download={worker.cvFilename || true}
                  className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#765a3e]"
                >
                  <Download size={14} />
                  {english ? "Download CV" : "تنزيل السيرة الذاتية"}
                </a>
                <a
                  href={worker.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#765a3e]"
                >
                  <Eye size={14} />
                  {english ? "View CV" : "عرض السيرة الذاتية"}
                </a>
              </>
            ) : (
              <span className="text-[#85817b]" dir={english ? "ltr" : "rtl"}>
                {english ? "No CV available" : "لا توجد سيرة ذاتية"}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
