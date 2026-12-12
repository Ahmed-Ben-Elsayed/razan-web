"use client";

import { useActionState, useMemo } from "react";
import { Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import { sendContactMessage } from "@/app/actions/contactMessages";

export function ContactContent({ locale, content }) {
  const [submission, formAction, isPending] = useActionState(
    sendContactMessage,
    { status: "idle" },
  );
  const phoneCountries = useMemo(() => {
    const regionNames = new Intl.DisplayNames([locale], { type: "region" });
    return getCountries()
      .map((country) => ({
        country,
        name: regionNames.of(country) || country,
        callingCode: getCountryCallingCode(country),
      }))
      .sort((first, second) => first.name.localeCompare(second.name, locale));
  }, [locale]);

  return (
    <section className="bg-[#fcf9f7] px-4 pb-12 pt-2 sm:px-6 lg:px-15" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="mx-auto grid max-w-7xl gap-5 [direction:ltr] lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside dir={locale === "ar" ? "rtl" : "ltr"} className="rounded-2xl bg-[#19130c] p-4 text-white sm:p-5">
          <h2 className="mb-4 text-base font-bold">{content.directTitle}</h2>
          <div className="space-y-3">
            {content.contactGroups.map((group) => {
              const hasContact = group.email || group.phones?.length || group.address || group.hours;
              if (!hasContact) return null;

              return (
                <div key={group.title} className="rounded-xl bg-white/10 p-3">
                  <h3 className="mb-2 text-xs font-semibold text-white/70">{group.title}</h3>
                  {group.email ? (
                    <a href={`mailto:${group.email}`} className="flex items-center gap-2 text-xs leading-5 text-white">
                      <Mail size={14} aria-hidden="true" />
                      {group.email}
                    </a>
                  ) : null}
                  {group.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="mt-1 flex items-center gap-2 text-xs leading-5 text-white">
                      <Phone size={14} aria-hidden="true" />
                      {phone}
                    </a>
                  ))}
                  {group.address ? (
                    <p className="flex items-start gap-2 text-xs leading-5 text-white">
                      <MapPin size={14} className="mt-1 shrink-0" aria-hidden="true" />
                      {group.address}
                    </p>
                  ) : null}
                  {group.hours ? (
                    <p className="mt-1 flex items-start gap-2 text-xs leading-5 text-white">
                      <Clock3 size={14} className="mt-1 shrink-0" aria-hidden="true" />
                      <span>{group.hours}</span>
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </aside>

        <div dir={locale === "ar" ? "rtl" : "ltr"} className="rounded-2xl border border-[#eee9e5] bg-white p-4 sm:p-6 lg:p-7">
          <form action={formAction} className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label>
                Company website
                <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <Field label={content.name} required>
              <input required maxLength={120} name="name" autoComplete="name" placeholder={content.namePlaceholder} className="w-full rounded-md border border-[#eee9e5] px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]" />
            </Field>
            <Field label={content.email} required>
              <input required maxLength={254} type="email" name="email" autoComplete="email" placeholder="example@example.com" className="w-full rounded-md border border-[#eee9e5] px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]" dir="ltr" />
            </Field>
            <Field label={content.phone} required>
              <div className="flex gap-2" dir={locale === "ar" ? "rtl" : "ltr"}>
                <select
                  name="phoneCountry"
                  defaultValue="SA"
                  aria-label={content.phoneCode}
                  className="w-36 shrink-0 rounded-md border border-[#eee9e5] bg-white px-2 py-2.5 text-xs outline-none focus:border-[#b99b72]"
                >
                  {phoneCountries.map(({ country, name, callingCode }) => (
                    <option key={country} value={country}>
                      +{callingCode} — {name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel-national"
                  inputMode="tel"
                  maxLength={20}
                  placeholder={content.phonePlaceholder}
                  className="min-w-0 w-full rounded-md border border-[#eee9e5] px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]"
                  dir="ltr"
                />
              </div>
            </Field>
            <Field label={content.service} required>
              <select required name="service" defaultValue="" className="w-full rounded-md border border-[#eee9e5] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#b99b72]">
                <option value="" disabled>{content.servicePlaceholder}</option>
                {content.services.map((service) => <option key={service} value={service}>{service}</option>)}
              </select>
            </Field>
            <Field label={content.message} className="sm:col-span-2">
              <textarea name="message" maxLength={5000} placeholder={content.messagePlaceholder} className="min-h-28 w-full resize-y rounded-md border border-[#eee9e5] px-3 py-3 text-xs outline-none focus:border-[#b99b72]" />
            </Field>
            <div className="flex flex-col items-start gap-2 sm:col-span-2 sm:items-end">
              <button disabled={isPending} type="submit" className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#73583e] px-5 text-xs font-semibold text-white hover:bg-[#5f4833] disabled:cursor-not-allowed disabled:opacity-60">
                {isPending ? content.sending : content.submit}
                {!isPending ? <Send size={14} aria-hidden="true" /> : null}
              </button>
              {submission.status === "success" ? (
                <p role="status" className="text-xs text-[#73583e]">{content.sent}</p>
              ) : null}
              {submission.status === "invalid" || submission.status === "error" ? (
                <p role="alert" className="text-xs text-red-600">{content.sendError}</p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl text-center text-[13px] text-[#8c8279]">{content.privacy}</p>
    </section>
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
