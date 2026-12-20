import Image from "next/image";
import { CalendarDays, ChevronLeft } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";
import { getBlogPosts } from "@/apiServices/blogs";

export async function Blog({ content = {} } = {}) {
  const locale = await getLocale();
  const t = await getTranslations("Blog");
  const postLimit = Number.isInteger(content.postLimit) && content.postLimit > 0
    ? content.postLimit
    : 3;
  const { articles } = await getBlogPosts(locale, {
    limit: postLimit,
  });

  return (
    <section
      id="blog"
      aria-labelledby="blog-title"
      className="mb-24 px-8 sm:mb-30 sm:px-6 lg:px-15"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-7xl">
        <ScrollReveal className="mb-7 flex flex-col gap-4 min-[540px]:flex-row min-[540px]:items-end min-[540px]:justify-between sm:mb-8">
        <header>
          <div className="text-start">
            <h2 id="blog-title" className="text-2xl font-bold leading-[1.5] text-[#171411] sm:text-3xl">
              {content.title || t("title")}
            </h2>
            <p className="mt-2 text-xs leading-6 text-[#687386] sm:text-sm">
              {content.description || t("description")}
            </p>
          </div>
        </header>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-1 self-end text-sm font-semibold text-[#73583e] transition-colors hover:text-[#4b3828] min-[540px]:mb-1"
          >
            {content.browseMore || t("browseMore")}
            <ChevronLeft size={15} className="ltr:rotate-180 mt-0.5" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 min-[560px]:grid-cols-3 lg:gap-5" dir={locale === "ar" ? "rtl" : "ltr"}>
          {articles.map((article, index) => (
            <ScrollReveal key={article.id} delay={index * 0.08} className="h-full">
            <article
              className="flex h-full flex-col rounded-xl border border-[#eee9e5] bg-white p-3 shadow-[0_2px_4px_rgba(30,24,18,0.1)] sm:p-3.5"
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <Link href={`/blog/${article.categorySlug}/${article.slug}`} className="group relative block aspect-[1.25] overflow-hidden rounded-lg ">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 44vw, 92vw"
                    className="object-ccover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : null}
                <span className={`absolute top-2 rounded-sm bg-[#73583e] px-3 py-1 text-sm font-semibold text-white ${locale === "ar" ? "left-2" : "right-2"}`}>
                  {article.categoryLabel}
                </span>
              </Link>

              <div className="flex flex-1 flex-col pt-3">
                <Link href={`/blog/${article.categorySlug}/${article.slug}`} className="text-md font-normal leading-6 text-[#171411] transition-colors hover:text-[#73583e] sm:text-[18px]">
                  {article.title}
                </Link>
                {article.author ? (
                  <p className="mt-2 text-xs text-[#737373]">
                    {t("authorLabel")}: {article.author}
                  </p>
                ) : null}
                <p className="mt-2 line-clamp-3 text-sm font-medium leading-[1.7] text-[#737373]">
                  {article.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3 text-[12px] font-semibold text-[#73583e]">
                  <time dateTime={article.dateTime} className="inline-flex items-center gap-1 whitespace-nowrap text-[#4B5563]">
                    <CalendarDays size={14} className="text-[#d4ad67]" aria-hidden="true" />
                    {article.date}
                  </time>
                  <Link href={`/blog/${article.categorySlug}/${article.slug}`} className="inline-flex items-center gap-1 font-semibold hover:text-[#4b3828]">
                    {content.readMore || t("readMore")}
                    <ChevronLeft size={13} className="ltr:rotate-180 mt-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
