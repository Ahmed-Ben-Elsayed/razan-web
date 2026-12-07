import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function ArticleContent({ article, content, locale }) {
  return (
    <section className="bg-[#fcf9f7] mb-24 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[minmax(0,1fr)_850px] lg:gap-12">
        <article className="min-w-0 max-w-6xl px-2 lg:px-0 order-2 text-start">
          <h2 className="mb-3 text-lg font-bold text-[#171411]">
            {content.introduction}
          </h2>
          <p className="text-[13px] leading-7 text-[#5f5a55]">
            {article.intro}
          </p>
          <div className="mt-5 space-y-5">
            {article.sections.map((section, index) => (
              <section key={section.title} id={`section-${index + 1}`}>
                <h2 className="mb-2 text-base font-bold leading-7 text-[#171411]">
                  {index + 1}. {section.title}
                </h2>
                <p className="text-sm leading-7 text-[#5f5a55]">
                  {section.body}
                </p>
                {section.points?.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-[13px] leading-6 text-[#5f5a55]">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <section id="conclusion" className="mt-6">
            <h2 className="mb-2 text-base font-bold text-[#171411]">
              {content.conclusion}
            </h2>
            <p className="text-[13px] leading-7 text-[#5f5a55]">
              {article.conclusion}
            </p>
          </section>
        </article>

        <aside className="space-y-5 order-1">
          <nav
            aria-label={content.tocTitle}
            className="rounded-xl border border-[#eee9e5] bg-white p-4"
          >
            <h2 className="mb-3 text-sm font-bold text-[#171411]">
              {content.tocTitle}
            </h2>
            <p className="text-[13px] my-2 text-[#AA8D58] border-s-2 ps-2 border-[#AA8D58]">
              {content.introduction}
            </p>
            <ol className="space-y-2  pe-3 text-[12px] leading-5 text-[#665c53]">
              {article.sections.map((section, index) => (
                <li key={section.title}>
                  <Link
                    className="hover:text-[#73583e]"
                    href={`#section-${index + 1}`}
                  >
                    {section.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="hover:text-[#73583e]" href="#conclusion">
                  {content.conclusion}
                </Link>
              </li>
            </ol>
          </nav>
          <div className="rounded-xl bg-[#33271c] p-5 text-white">
            <h2 className="text-base font-bold">{content.ctaTitle}</h2>
            <p className="mt-2 text-xs leading-6 text-white/80">
              {content.ctaDescription}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-md bg-white/10 px-3 text-xs font-semibold hover:bg-white/20"
            >
              {content.ctaButton}
              <ChevronLeft size={14} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
