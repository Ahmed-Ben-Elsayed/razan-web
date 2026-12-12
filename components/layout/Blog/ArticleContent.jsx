import { createElement } from "react";
import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  HeadingJSXConverter,
  RichText,
} from "@payloadcms/richtext-lexical/react";

const sectionHeadingTags = new Set(["h2", "h3", "h4", "h5", "h6"]);

const addSectionHeadingIds = (richText, sections, locale) => {
  let sectionIndex = 0;
  const addIds = (nodes) =>
    nodes.map((node) => {
      const children = Array.isArray(node.children)
        ? addIds(node.children)
        : node.children;
      const format =
        locale === "ar" && node.format === "start"
          ? "end"
          : locale === "ar" && node.format === "end"
            ? "start"
            : node.format;
      const normalizedNode = {
        ...node,
        ...(children === node.children ? {} : { children }),
        ...(format === node.format ? {} : { format }),
      };

      if (node.type !== "heading" || !sectionHeadingTags.has(node.tag)) {
        return normalizedNode;
      }

      const section = sections[sectionIndex];
      sectionIndex += 1;
      return {
        ...normalizedNode,
        ...(section ? { sectionId: section.id } : {}),
      };
    });

  return {
    ...richText,
    root: {
      ...richText.root,
      children: addIds(richText.root.children),
    },
  };
};

export function ArticleContent({ article, content, locale }) {
  const direction = locale === "ar" ? "rtl" : "ltr";
  const richTextWithSectionIds = article.content
    ? addSectionHeadingIds(article.content, article.sections, locale)
    : null;
  const converters = ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: (args) => {
      const { node, nodesToJSX } = args;
      if (!sectionHeadingTags.has(node.tag)) {
        return HeadingJSXConverter.heading(args);
      }

      return createElement(
        node.tag,
        node.sectionId ? { id: node.sectionId } : undefined,
        nodesToJSX({ nodes: node.children }),
      );
    },
  });

  return (
    <section className="bg-[#fcf9f7] mb-24 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_850px] lg:gap-12">
        <article
          dir={direction}
          className="min-w-0 max-w-6xl px-2 lg:px-0 order-2 text-start"
        >
          {article.intro ? (
            <section id="introduction">
              <h2 className="mb-3 text-lg font-bold text-[#171411]">
                {content.introduction}
              </h2>
              <p className="text-[13px] leading-7 text-[#171411]">
                {article.intro}
              </p>
            </section>
          ) : null}
          {article.content ? (
            <RichText
              data={richTextWithSectionIds}
              converters={converters}
              className="mt-5 space-y-4 text-start text-sm leading-7 text-[#171411] [&_h1]:text-lg [&_h1]:font-bold [&_h1]:text-[#171411] [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-[#171411] [&_h3]:font-semibold [&_h3]:text-[#171411] [&_ol]:list-decimal [&_ol]:ps-5 [&_ul]:list-disc [&_ul]:ps-5"
            />
          ) : null}
          {article.conclusion ? (
            <section id="conclusion" className="mt-6">
              <h2 className="mb-2 text-base font-bold text-[#171411]">
                {content.conclusion}
              </h2>
              <p className="text-[13px] leading-7 text-[#171411]">
                {article.conclusion}
              </p>
            </section>
          ) : null}
        </article>

        <aside className="space-y-5 order-1">
          <nav
            aria-label={content.tocTitle}
            className="rounded-xl border border-[#eee9e5] bg-white p-4"
          >
            <h2 className="mb-3 text-sm font-bold text-[#171411]">
              {content.tocTitle}
            </h2>
            <ol className="space-y-2  pe-3 text-[12px] leading-5 text-[#171411]">
              {article.sections
                .filter((section) => section.title)
                .map((section) => (
                  <li key={section.id}>
                    <Link
                      className="hover:text-[#73583e]"
                      href={`#${section.id}`}
                    >
                      {section.title}
                    </Link>
                  </li>
                ))}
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
