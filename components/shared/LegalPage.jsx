import { RichText } from "@payloadcms/richtext-lexical/react";

export function LegalPage({ title, content, locale, emptyMessage }) {
  return (
    <main className="flex-1 bg-[#fcf9f7] px-4 py-5 sm:px-6 lg:px-12">
      <article
        dir={locale === "ar" ? "rtl" : "ltr"}
        className="mx-auto max-w-7xl rounded-2xl border border-[#eee9e5] bg-white px-5 py-4 text-start sm:px-8 sm:py-4"
      >
        <h1 className="mb-6  text-2xl font-bold text-[#171411]">{title}</h1>
        {content ? (
          <RichText
            data={content}
            className="space-y-4 text-sm leading-7 text-[#171411] [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-lg [&_h2]:font-bold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:ps-5 [&_ul]:list-disc [&_ul]:ps-5 [&_a]:text-[#73583e] [&_a]:underline"
          />
        ) : (
          <p role="status" className="text-sm leading-7 text-[#687386]">
            {emptyMessage}
          </p>
        )}
      </article>
    </main>
  );
}
