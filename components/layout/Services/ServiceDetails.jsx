import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { BadgeCheck, ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const gallerySlots = {
  "four-image": [
    ["rightTop", "right-0 top-0 h-[55%] w-[47.8%]"],
    ["rightBottom", "right-0 top-[60.9%] h-[31.1%] w-[47.8%]"],
    ["leftTop", "left-0 top-[10.9%] h-[31.1%] w-[47.8%]"],
    ["leftBottom", "left-0 top-[44.9%] h-[55.1%] w-[47.8%]"],
  ],
  "three-image-left-stack": [
    ["leftTop", "left-0 top-0 h-[34.9%] w-[47.8%]"],
    ["leftBottom", "left-0 top-[38.2%] h-[61.8%] w-[47.8%]"],
    ["rightMiddle", "right-0 top-[17.4%] h-[61.8%] w-[47.8%]"],
  ],
  "three-image-right-stack": [
    ["rightTop", "right-0 top-0 h-[59.9%] w-[47.8%]"],
    ["rightBottom", "right-0 top-[66.2%] h-[33.8%] w-[47.8%]"],
    ["leftMiddle", "left-0 top-[24.4%] h-[59.9%] w-[47.8%]"],
  ],
};

const galleryAspect = {
  "four-image": "aspect-[523/534]",
  "three-image-left-stack": "aspect-[523/476]",
  "three-image-right-stack": "aspect-[523/491]",
};

function ServiceGallery({ images, label, layout }) {
  return (
    <div
      className={`relative w-full ${galleryAspect[layout]}`}
      role="img"
      aria-label={label}
      dir="ltr"
    >
      {gallerySlots[layout].map(([slot, position]) => (
        <div key={slot} className={`absolute overflow-hidden rounded-xl ${position}`}>
          <Image src={images[slot]} alt="" aria-hidden="true" fill sizes="(min-width: 768px) 24vw, 48vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export async function ServicesDetails({ locale: providedLocale, service }) {
  const locale = providedLocale || await getLocale();
  const t = await getTranslations("ServicesList");
  if (!service) return null;
  const id = service.slug;
  const title = service.title;
  const description = service.description;
  const features = service.features;
  const layout = service.layout;
  const slotNames =
    layout === "three-image-left-stack"
      ? ["leftTop", "leftBottom", "rightMiddle"]
      : layout === "three-image-right-stack"
        ? ["rightTop", "rightBottom", "leftMiddle"]
        : ["rightTop", "rightBottom", "leftTop", "leftBottom"];
  const galleryImages = service?.gallery?.length
    ? Object.fromEntries(service.gallery.map((item, index) => [
        slotNames[index],
        item.url,
      ]))
    : {};

  return (
    <section id="services" aria-label={t("sectionLabel")} className="mb-24 px-4 sm:px-6 lg:px-10" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="mx-auto  max-w-7xl px-4 lg:px-5 sm:px-6 ">
        {(() => {
          const rowIsRtl = locale === "ar";
          const copy = (
            <div className="order-1 text-start sm:order-none sm:py-6" dir={locale === "ar" ? "rtl" : "ltr"}>
              <h2 className="text-xl font-bold text-[#171411] sm:text-2xl">{title}</h2>
              <p className="mt-3 max-w-xl text-md leading-7 text-[#687386]">{description}</p>

              <h3 className="mt-5 text-md font-bold text-[#171411]">{t("featuresTitle")}</h3>
              <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-3 min-[420px]:grid-cols-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm leading-5 text-[#101828]">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[#b39052] text-white">
                      <BadgeCheck size={15} aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/countries"
                className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
              >
                {t("cta")}
                <ChevronLeft size={15} className="" aria-hidden="true" />
              </Link>
            </div>
          );

          const gallery = (
            service.gallery.length ? (
              <div className="order-2 min-w-0 w-full sm:order-none sm:max-w-[450px] sm:justify-self-start sm:py-6">
                <ServiceGallery images={galleryImages} label={title} layout={layout} />
              </div>
            ) : null
          );

          return (
            <ScrollReveal key={id} delay={0.08}>
              <div dir={rowIsRtl ? "rtl" : "ltr"} className="grid items-center gap-4 py-8 sm:grid-cols-2 sm:gap-10 sm:py-10 lg:gap-16">
                {gallery}
                {copy}
              </div>
            </ScrollReveal>
          );
        })()}
      </div>
    </section>
  );
}
