import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { routing } from "@/i18n/routing";
import "../../globals.css";
import { Navbar } from "../../../../components/layout/Navbar/Navbar";
import { Footer } from "../../../../components/layout/Footer/Footer";
import { FloatingContact } from "../../../../components/layout/FloatingContact";
import NextTopLoader from "nextjs-toploader";
import { getSiteMetadata } from "@/i18n/metadata";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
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

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={`${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <NextIntlClientProvider messages={messages}>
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
