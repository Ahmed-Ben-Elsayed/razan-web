"use client";

import { Award, Shield, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const cardStyles = {
  license: {
    icon: Shield,
    iconColor: "bg-[#9b6b3c]",
  },
  quality: {
    icon: UsersRound,
    iconColor: "bg-[#00b982]",
  },
  experience: {
    icon: Award,
    iconColor: "bg-[#c20c0c]",
  },
};

function FeatureCard({ feature, locale, className = "" }) {
  const Icon = cardStyles[feature.id].icon;

  return (
    <motion.article
      className={`rounded-xl border h-fit border-[#eee9e5]  bg-white p-4 text-start shadow-[0_2px_10px_rgba(52,37,24,0.02)] sm:p-5 ${className}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: feature.delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-white ${cardStyles[feature.id].iconColor}`}
        aria-hidden="true"
      >
        <Icon size={19} strokeWidth={2} />
      </div>
      <h3 className="text-sm font-bold text-[#171411] sm:text-[15px]">
        {feature.title}
      </h3>
      <p className="mt-2 text-[11px] leading-[1.8] font-medium text-[#4A5565] sm:text-[13px]">
        {feature.description}
      </p>
      {feature.licenseNumber && (
        <div className="mt-3 rounded-md flex  items-center gap-1 border border-[#f1e8dc] bg-[#fbf7f1] px-2.5 py-1.5 text-[11px] ms-0.5 font-semibold text-[#0A0F1C]">
            <span className='h-1.5 w-1.5 rounded-full bg-[#D4B06E] inline-block mr-1 rtl:ml-1 rtl:mr-0'></span>
          {feature.licenseNumber}
        </div>
      )}
    </motion.article>
  );
}

export function Features({ locale, translations: t, servicesHref = "#services" }) {
  const features = [
    {
      id: "license",
      delay: 0,
      title: t.licenseTitle,
      description: t.licenseDescription,
      licenseNumber: t.licenseNumber,
    },
    {
      id: "quality",
      delay: 120,
      title: t.qualityTitle,
      description: t.qualityDescription,
    },
    {
      id: "experience",
      delay: 60,
      title: t.experienceTitle,
      description: t.experienceDescription,
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="features-title"
      className="px-1  sm:px-6 mb-30  lg:px-8 "
        dir={locale === "ar" ? "rtl" : "ltr"}
      
    >
      <div
        className={`mx-auto grid w-full max-w-7xl px-7 grid-cols-1 items-center gap-5 lg:flex md:justify-between md:gap-0 ${locale === "ar" ? "md:flex-row" : "md:flex-row-reverse"}`}
        dir="ltr"
      >
        <ScrollReveal className="text-start lg:ms-5 lg:w-[38%] lg:px-4">
        <div dir={locale === "ar" ? "rtl" : "ltr"}>
          <h2
            id="features-title"
            className="text-2xl font-bold tracking-tight text-[#171411] sm:text-[28px]"
          >
            {t.title}
          </h2>
          <p className="mt-3   w-full text-md leading-7 text-[#687386]">
            {t.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-start gap-4">
            <Link
              href={servicesHref}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833]"
            >
              {t.primaryCta}
              <span  aria-hidden="true" className="ltr:rotate-180 font-normal mt-0.5 text-[19px]">‹</span>
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#73583e] transition-colors hover:text-[#4b3828]"
            >
              {t.secondaryCta}
              <span aria-hidden="true" className="ltr:rotate-180 font-normal mt-0.5 text-[18px]">‹</span>
            </Link>
          </div>
        </div>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 md:flex mt-10 lg:w-[52%] md:items-center md:justify-end md:gap-7" dir={locale === "en" ? "rtl" : "ltr"}>
          <FeatureCard feature={features[2]} locale={locale} className="md:min-h-[172px] md:w-[46%]" />
          <div className="grid gap-4 md:w-[46%] md:grid-cols-1">
            <FeatureCard feature={features[0]} locale={locale} />
            <FeatureCard feature={features[1]} locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
