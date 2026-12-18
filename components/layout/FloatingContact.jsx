import { Phone } from "lucide-react";
import { getLocale } from "next-intl/server";
import { GetContactData } from "@/apiServices/contact";
import { Link } from "@/i18n/navigation";

export async function FloatingContact() {
  const locale = await getLocale();
  const contact = await GetContactData({ locale });
  const contactPhone = [
    ...(contact?.customerService?.phones ?? []),
    ...(contact?.sales?.phones ?? []),
  ].find((item) => item?.number)?.number;

  const whatsapp = String(contactPhone ?? "").replace(/\D/g, "");
  const phone = String(contactPhone ?? "").replace(/\s/g, "");

  if (!whatsapp && !phone) return null;

  const labels = locale === "ar"
    ? { whatsapp: "تواصل عبر واتساب", phone: "اتصل بنا" }
    : { whatsapp: "Chat on WhatsApp", phone: "Call us" };

  return (
    <aside
      className="fixed bottom-4 end-4 z-50 flex flex-col-reverse gap-3 sm:bottom-6 sm:end-6"
      aria-label={locale === "ar" ? "أزرار التواصل السريع" : "Quick contact"}
    >
      {whatsapp ? (
        <Link
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label={labels.whatsapp}
          title={labels.whatsapp}
          className="flex size-[40px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(23,20,17,0.22)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <WhatsAppIcon />
        </Link>
      ) : null}

      {phone ? (
        <Link
          href={`tel:${phone}`}
          aria-label={labels.phone}
          title={labels.phone}
          className="flex size-[40px] items-center justify-center rounded-full bg-[#171717] text-white shadow-[0_6px_20px_rgba(23,20,17,0.22)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <Phone size={17} strokeWidth={2} aria-hidden="true" />
        </Link>
      ) : null}
    </aside>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.9 11.9 0 0 0 12.07 0C5.5 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.96L.07 24l6.27-1.65a11.9 11.9 0 0 0 5.7 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.45-8.41ZM12.05 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.32A9.91 9.91 0 0 1 12.05 2.1a9.86 9.86 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.46 9.81-9.92 9.81Zm5.44-7.35c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.06 2.89 1.21 3.09.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}
