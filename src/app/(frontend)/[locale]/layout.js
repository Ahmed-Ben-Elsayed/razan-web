import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { routing } from "@/i18n/routing";
import "../../globals.css";
import { Navbar } from "../../../../components/layout/Navbar/Navbar";
import { Footer } from "../../../../components/layout/Footer/Footer";
import { FloatingContact } from "../../../../components/layout/FloatingContact";
import NextTopLoader from "nextjs-toploader";
import Script from "next/script";
import { getSiteMetadata } from "@/i18n/metadata";
import { getSeoSettings } from "@/apiServices/seo";

const escapeScriptEndTag = (code) => code.replace(/<\/script/gi, "<\\/script");

const plexArabic = localFont({
  src: [
    { path: "./fonts/IBM-Plex-Sans-Arabic-400.ttf", weight: "400" },
    { path: "./fonts/IBM-Plex-Sans-Arabic-600.ttf", weight: "600" },
    { path: "./fonts/IBM-Plex-Sans-Arabic-700.ttf", weight: "700" },
  ],
  variable: "--font-ibm-plex",
  display: "swap",
});
export async function generateMetadata() {
  return getSiteMetadata();
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();
  const seo = await getSeoSettings({ locale });
  let schemaMarkup = null;

  if (seo.schemaMarkup) {
    try {
      schemaMarkup = JSON.stringify(JSON.parse(seo.schemaMarkup)).replace(
        /</g,
        "\\u003c",
      );
    } catch (error) {
      throw new Error("SEO schema markup must contain valid JSON.", { cause: error });
    }
  }

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={`${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <NextIntlClientProvider messages={messages}>
          {schemaMarkup ? (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: schemaMarkup }}
            />
          ) : null}
          {seo.headCode ? (
            <Script
              id="seo-head-code"
              strategy="beforeInteractive"
              dangerouslySetInnerHTML={{
                __html: escapeScriptEndTag(seo.headCode),
              }}
            />
          ) : null}
          {seo.bodyCode ? (
            <Script
              id="seo-body-code"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: escapeScriptEndTag(seo.bodyCode),
              }}
            />
          ) : null}
          <NextTopLoader color="#705234" />
          <Navbar />
          {children}
          <Footer />
          <FloatingContact />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
