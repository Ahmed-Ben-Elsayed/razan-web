"use client";

import { useState } from "react";
import { Clock3, Mail, MapPin, Phone, Send, Instagram } from "lucide-react";

export function ContactContent({ locale, content }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-[#fcf9f7] px-4 pb-12 pt-2 sm:px-6 lg:px-15" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="mx-auto grid max-w-7xl gap-5 [direction:ltr] lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside dir={locale === "ar" ? "rtl" : "ltr"} className="rounded-2xl bg-[#19130c] p-4 text-white sm:p-5">
          <h2 className="mb-4 text-base font-bold">{content.directTitle}</h2>
          <div className="space-y-3">
            <ContactInfo icon={Phone} title={content.phoneTitle}>
              <a href="tel:+966573784770">+966 573 784 770</a>
              <a href="tel:+966595674748">+966 595 674 748</a>
            </ContactInfo>
            <ContactInfo icon={Mail} title={content.emailTitle}>
              <a href="mailto:email@info.com">email@info.com</a>
            </ContactInfo>
            <ContactInfo icon={Instagram} title={content.locationTitle}>
              <span>{content.location}</span>
            </ContactInfo>
            <ContactInfo icon={Clock3} title={content.hoursTitle}>
              <span>{content.hours}</span>
            </ContactInfo>
          </div>
        </aside>

        <div dir={locale === "ar" ? "rtl" : "ltr"} className="rounded-2xl border border-[#eee9e5] bg-white p-4 sm:p-6 lg:p-7">
          <form onSubmit={handleSubmit} className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <Field label={content.name} required>
              <input required name="name" autoComplete="name" placeholder={content.namePlaceholder} className="w-full rounded-md border border-[#eee9e5] px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]" />
            </Field>
            <Field label={content.email} required>
              <input required type="email" name="email" autoComplete="email" placeholder="example@example.com" className="w-full rounded-md border border-[#eee9e5] px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]" dir="ltr" />
            </Field>
            <Field label={content.phone} required>
              <input required type="tel" name="phone" autoComplete="tel" placeholder={content.phonePlaceholder} className="w-full rounded-md border border-[#eee9e5] px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]" dir="ltr" />
            </Field>
            <Field label={content.service} required>
              <select required name="service" defaultValue="" className="w-full rounded-md border border-[#eee9e5] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]">
                <option value="" disabled>{content.servicePlaceholder}</option>
                {content.services.map((service) => <option key={service} value={service}>{service}</option>)}
              </select>
            </Field>
            <Field label={content.message} className="sm:col-span-2">
              <textarea name="message" placeholder={content.messagePlaceholder} className="min-h-28 w-full resize-y rounded-md border border-[#eee9e5] px-3 py-3 text-xs outline-none focus:border-[#b99b72]" />
            </Field>
            <div className="flex flex-col items-start gap-2 sm:col-span-2 sm:items-end">
              <button type="submit" className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white hover:bg-[#5f4833]">
                {content.submit}<Send size={14} aria-hidden="true" />
              </button>
              {submitted && <p role="status" className="text-xs text-[#73583e]">{content.notSent}</p>}
            </div>
          </form>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl text-center text-[13px] text-[#8c8279]">{content.privacy}</p>
    </section>
  );
}

function ContactInfo({ icon: Icon, title, children }) {
  return (
    <div className="flex min-h-[62px] items-start justify-start gap-3 rounded-xl bg-white/10 p-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
        <Icon size={16} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1 text-xs leading-5 text-white">
        <span className="text-white/60">{title}</span>
        {children}
      </div>
    </div>
  );
}

function Field({ label, required, className = "", children }) {
  return (
    <label className={`block text-xs font-medium text-[#33271c] ${className}`}>
      <span className="mb-2 block">{label}{required && <span className="ms-1 text-red-500">*</span>}</span>
      {children}
    </label>
  );
}
