import { getLocale, getTranslations } from "next-intl/server";
import {
  ChevronLeft,
  ChevronRight,
  Headset,
  MessageCircle,
  Send,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "../../shared/ScrollMotion";

const customerKeys = ["amal", "shahd", "eman"];

export async function Customers() {
  const locale = await getLocale();
  const t = await getTranslations("Customers");
  const isRtl = locale === "ar";

  return (
    <section
      id="customers"
      aria-labelledby="customers-title"
      dir={isRtl ? "rtl" : "ltr"}
      className="mb-24 px-8 sm:mb-30 sm:px-6 lg:px-15 "
    >
      <div className="mx-auto w-full max-w-7xl">
        <ScrollReveal className="mb-8 text-center sm:mb-9">
        <header>
          <h2
            id="customers-title"
            className="text-2xl font-bold leading-[1.5] text-[#171411] sm:text-3xl"
          >
            {t("title")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-[#687386] sm:text-sm">
            {t("description")}
          </p>
        </header>
        </ScrollReveal>

        <div
          className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
          dir={isRtl ? "rtl" : "ltr"}
        >
          {customerKeys.map((key) => (
            <ScrollReveal key={key} delay={customerKeys.indexOf(key) * 0.08} className="h-full">
            <article
              className="flex h-full min-h-[182px] flex-col justify-between rounded-xl border border-[#eee9e5] bg-white p-3.5 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-4"
              dir={isRtl ? "rtl" : "ltr"}
            >
              <div>
                <div className="flex items-center justify-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[#eee9e5] text-[#d4ad67]"
                  >
                    <Headset size={26} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 text-start">
                    <h3 className="text-xs font-bold text-[#171411] sm:text-sm">
                      {t(`${key}.name`)}
                    </h3>
                    <p className="mt-1 text-[10px] leading-4 text-[#8c8c8c] sm:text-[11px]">
                      {t(`${key}.role`)}
                    </p>
                  </div>
                </div>
                <p className="mt-3 w-[90%] text-[12px] leading-[1.7] text-[#424242] sm:text-sm">
                  {t(`${key}.description`)}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Link
                  href="#contact"
                  className="inline-flex min-h-8  flex-1 items-center justify-center gap-1.5 rounded-md bg-[#73583e] px-1 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833] sm:text-xs"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16.8807 0.139862C17.2946 -0.0109807 17.7431 -0.0405237 18.1732 0.0547053C18.6034 0.149934 18.9974 0.365978 19.3091 0.677445C19.6207 0.988912 19.8369 1.38286 19.9324 1.81299C20.0278 2.24311 19.9985 2.69154 19.8478 3.10558L14.7421 18.4084C14.6179 18.7845 14.3992 19.1224 14.1071 19.3897C13.815 19.6571 13.4591 19.8451 13.0735 19.9356C12.6889 20.0291 12.2865 20.0211 11.9059 19.9125C11.5253 19.8038 11.1794 19.5981 10.9021 19.3156L8.1621 16.5884L5.28496 18.077C5.17467 18.1342 5.05137 18.1616 4.92724 18.1566C4.8031 18.1516 4.68243 18.1143 4.57713 18.0483C4.47182 17.9824 4.38553 17.8902 4.32678 17.7807C4.26803 17.6712 4.23884 17.5483 4.2421 17.4241L4.36067 12.8756L14.425 5.56558C14.5199 5.49663 14.6003 5.40967 14.6616 5.30964C14.7229 5.20962 14.764 5.0985 14.7823 4.98263C14.8007 4.86675 14.7961 4.74839 14.7687 4.63431C14.7413 4.52022 14.6918 4.41265 14.6228 4.31772C14.5539 4.22279 14.4669 4.14237 14.3669 4.08106C14.2669 4.01974 14.1557 3.97872 14.0399 3.96035C13.924 3.94198 13.8056 3.94661 13.6915 3.97398C13.5775 4.00135 13.4699 4.05092 13.375 4.11986L3.14068 11.5541L0.669246 9.08272C0.402893 8.81629 0.206524 8.48816 0.0976079 8.12752C-0.0113082 7.76687 -0.0293936 7.3849 0.0449606 7.01558C0.119595 6.61197 0.300226 6.23548 0.568333 5.92469C0.83644 5.61391 1.18238 5.38002 1.57067 5.247H1.57639L16.8807 0.139862Z"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      fill="white"
                    />
                  </svg>
                  <span>{t("contact")}</span>
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#c9a56d] px-2 text-xs font-semibold text-[#a98751] transition-colors hover:bg-[#fbf7f1] sm:text-xs"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.5 19C14.7468 19 19 14.7468 19 9.5C19 4.25315 14.7468 0 9.5 0C4.25315 0 0 4.25315 0 9.5C0 10.81 0.266 12.0583 0.7448 13.1936C1.00985 13.8206 1.1419 14.1341 1.159 14.3716C1.17515 14.6091 1.10485 14.8694 0.9652 15.3909L0 19L3.60905 18.0348C4.1306 17.8951 4.3909 17.8258 4.6284 17.841C4.8659 17.8581 5.1794 17.9901 5.8064 18.2552C6.97552 18.7476 8.23142 19.0008 9.5 19Z"
                      fill="#AA8D58"
                    />
                    <path
                      d="M6.25852 9.85815L7.08597 8.8312C7.43462 8.398 7.86497 7.9952 7.90012 7.4176C7.90772 7.27225 7.80512 6.61865 7.60087 5.3105C7.52012 4.79655 7.03942 4.75 6.62427 4.75C6.08277 4.75 5.81202 4.75 5.54317 4.8735C5.20307 5.02835 4.85442 5.4644 4.77747 5.83015C4.71667 6.1199 4.76227 6.3194 4.85252 6.7184C5.23442 8.41225 6.13217 10.0852 7.52297 11.4769C8.91472 12.8677 10.5877 13.7655 12.2825 14.1474C12.6815 14.2376 12.88 14.2832 13.1698 14.2225C13.5355 14.1465 13.9716 13.7969 14.1274 13.4567C14.2499 13.1879 14.2499 12.9171 14.2499 12.3756C14.2499 11.9595 14.2034 11.4798 13.6894 11.399C12.3813 11.1938 11.7277 11.0922 11.5823 11.0998C11.0057 11.134 10.6019 11.5653 10.1687 11.9139L9.14177 12.7404"
                      fill="white"
                    />
                    <path
                      d="M6.25852 9.85815L7.08597 8.8312C7.43462 8.398 7.86497 7.9952 7.90012 7.4176C7.90772 7.27225 7.80512 6.61865 7.60087 5.3105C7.52012 4.79655 7.03942 4.75 6.62427 4.75C6.08277 4.75 5.81202 4.75 5.54317 4.8735C5.20307 5.02835 4.85442 5.4644 4.77747 5.83015C4.71667 6.1199 4.76227 6.3194 4.85252 6.7184C5.23442 8.41225 6.13217 10.0852 7.52297 11.4769C8.91472 12.8677 10.5877 13.7655 12.2825 14.1474C12.6815 14.2376 12.88 14.2832 13.1698 14.2224C13.5355 14.1464 13.9716 13.7969 14.1274 13.4568C14.2499 13.1879 14.2499 12.9171 14.2499 12.3756C14.2499 11.9595 14.2034 11.4798 13.6894 11.399C12.3813 11.1938 11.7277 11.0922 11.5823 11.0998C11.0057 11.134 10.6019 11.5653 10.1687 11.9139L9.14177 12.7404"
                      stroke="white"
                    />
                  </svg>
                  <span>{t("whatsapp")}</span>
                </Link>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="mt-7 flex cursor-pointer items-center justify-center gap-3 text-[#163047]"
          dir={isRtl ? "rtl" : "ltr"}
        >
          <ChevronLeft size={16} strokeWidth={1.7} className="rtl:rotate-180" />
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#e2e5ea]" />
            <span className="size-1.5 rounded-full bg-[#e2e5ea]" />
            <span className="size-1.5 rounded-full bg-[#e2e5ea]" />
            <span className="h-1.5 w-7 rounded-full bg-[#dcbc7f]" />
          </div>
          <ChevronRight
            size={16}
            strokeWidth={1.7}
            className="text-[#b6bdc7] rtl:rotate-180"
          />
        </div>
      </div>
    </section>
  );
}
