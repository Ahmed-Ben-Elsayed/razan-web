"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { AddComment } from "@/apiServices/comments";

export function ReviewForm({ locale, content }) {
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isArabic = locale === "ar";

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmissionStatus("");
    setIsSubmitting(true);

    try {
      await AddComment(new FormData(form));
      form.reset();
      setSelectedImage("");
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-[#fcf9f7] px-4 pb-20 sm:px-6 lg:px-10" dir={isArabic ? "rtl" : "ltr"}>
      <div className="mx-auto max-w-4xl">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-[#eee9e5] bg-white p-5 shadow-[0_8px_30px_rgba(48,36,24,0.06)] sm:p-8 lg:p-10">
          <div className="grid gap-y-5 sm:gap-y-6">
            <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            <Field label={content.name} required>
              <input required name="name" autoComplete="name" placeholder={content.namePlaceholder} className="min-h-12 w-full rounded-lg border border-[#e8e1d8] px-4 py-3 text-sm text-[#33271c] outline-none transition placeholder:text-[#aaa199] focus:border-[#a98a60] focus:ring-2 focus:ring-[#a98a60]/15" />
            </Field>
            <Field label={content.job} required>
              <input required name="job" autoComplete="organization-title" placeholder={content.jobPlaceholder} className="min-h-12 w-full rounded-lg border border-[#e8e1d8] px-4 py-3 text-sm text-[#33271c] outline-none transition placeholder:text-[#aaa199] focus:border-[#a98a60] focus:ring-2 focus:ring-[#a98a60]/15" />
            </Field>
            </div>
            <Field label={content.image}>
              <input
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setSelectedImage(event.target.files?.[0]?.name || "")}
                className="min-h-12 w-full rounded-lg border border-[#e8e1d8] text-sm text-[#6e655c] file:me-4 file:cursor-pointer file:border-0 file:bg-[#f5f0e9] file:px-4 file:py-3 file:text-sm file:font-semibold file:text-[#73583e] hover:file:bg-[#eee5d8]"
              />
              {selectedImage && <span className="mt-2 block truncate text-xs text-[#8c8279]">{selectedImage}</span>}
            </Field>
            <Field label={content.comment} required>
              <textarea required name="comment" minLength={10} maxLength={2000} placeholder={content.commentPlaceholder} className="min-h-48 w-full resize-y rounded-lg border border-[#e8e1d8] px-4 py-3 text-sm leading-7 text-[#33271c] outline-none transition placeholder:text-[#aaa199] focus:border-[#a98a60] focus:ring-2 focus:ring-[#a98a60]/15 sm:min-h-56" />
            </Field>
          </div>

          <div className="mt-6 flex justify-end border-t border-[#f0ebe6] pt-5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#73583e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#5f4833] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? content.sending : content.submit}
              <Send size={16} aria-hidden="true" />
            </button>
          </div>

          {submissionStatus && (
            <p
              role={submissionStatus === "error" ? "alert" : "status"}
              className={`mt-4 rounded-lg px-4 py-3 text-sm leading-6 ${submissionStatus === "error" ? "bg-red-50 text-red-700" : "bg-[#f8f3eb] text-[#73583e]"}`}
            >
              {submissionStatus === "error" ? content.error : content.success}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, required = false, children }) {
  return (
    <label className="block text-sm font-medium text-[#33271c]">
      <span className="mb-2 block">{label}{required && <span className="ms-1 text-red-500">*</span>}</span>
      {children}
    </label>
  );
}
