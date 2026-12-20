"use client";

import { motion } from "framer-motion";
import Image from "next/image";
const cardWidth = "w-[38vw] sm:w-[30vw] md:w-[18vw]";
const galleryMotion = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
};
const photoMotion = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const photos = [
  {
    src: "/hero/1.png",
    height: "h-80 ",
    fit: "object-cover object-center  rounded ",
  },
  {
    src: "/hero/2.png",
    height: "h-90",
    fit: "object-cover object-bottom rounded",
    portrait: true,
  },
  {
    src: "/hero/3.png",
    height: "h-80",
    fit: "object-cover object-center rounded",
  },
  {
    src: "/hero/4.png",
    height: "h-90",
    fit: "object-cover object-center rounded",
  },
  {
    src: "/hero/5.png",
    height: "h-80",
    fit: "object-cover object-center rounded",
  },
];

export function HeroGallery({ label, images = [] }) {
  const galleryPhotos = photos.slice(0, 5).map((photo, index) => ({
    ...photo,
    ...(images[index]?.url ? { src: images[index].url } : {}),
    alt: images[index]?.alt || `${label} ${index + 1}`,
  }));

  return (
    <div
      role="region"
      aria-label={label}
      className="relative mx-auto mt-auto h-[250px] w-full max-w-7xl overflow-hidden sm:h-[310px] md:h-[380px] lg:h-[460px]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          variants={galleryMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="flex h-full w-full items-end justify-between gap-[1.5vw]"
        >
          {galleryPhotos.map((photo, index) => (
            <motion.div
              key={photo.src}
              variants={photoMotion}
              className={`relative ${cardWidth} shrink-0 overflow-hidden rounded-t-lg ${photo.height}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized={photo.src.startsWith("http")}
                sizes="(min-width: 768px) 18vw, (min-width: 640px) 30vw, 38vw"
                className={photo.fit}
                priority={index === 0}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute   inset-x-0 bottom-0 z-30 block h-10 w-full md:h-14"
      >
        <path d="M0 0 C30 17 70 17 100 0 V24 H0 Z" fill="#FDF9F6" />
      </svg>
    </div>
  );
}
