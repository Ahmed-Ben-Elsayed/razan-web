"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Headset, Search, Send } from "lucide-react";
import { getCustomerPage } from "@/app/actions/customers";

export function CustomerServiceTeam({ locale, content, initialCustomers }) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(initialCustomers.page || 1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const hasMounted = useRef(false);
  const requestId = useRef(0);
  const searchInResults = useRef("");
  const isRtl = locale === "ar";
  const pageCount = Math.max(customers.totalPages, 1);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    let cancelled = false;
    const currentRequestId = ++requestId.current;
    const delay = query.trim() === searchInResults.current ? 0 : 300;
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      setError("");

      try {
        const result = await getCustomerPage(page, query.trim());
        if (!cancelled && currentRequestId === requestId.current) {
          setCustomers(result);
          searchInResults.current = query.trim();
        }
      } catch (loadError) {
        console.error("Failed to load customer results", loadError);
        if (!cancelled && currentRequestId === requestId.current) {
          setError(
            isRtl
              ? "تعذر تحميل الموظفين. حاول مرة أخرى."
              : "Could not load employees. Please try again.",
          );
        }
      } finally {
        if (!cancelled && currentRequestId === requestId.current) {
          setIsLoading(false);
        }
      }
    }, delay);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [isRtl, page, query]);

  function updateQuery(value) {
    setQuery(value);
    setPage(1);
  }

  return (
    <section
      id="customer-service-team"
      className="bg-[#fcf9f7] px-4 pb-14 pt-3 sm:px-6 lg:px-8"
      dir={isRtl ? "rtl" : "ltr"}
      aria-busy={isLoading}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-7 max-w-md">
          <label htmlFor="customer-service-search" className="mb-1.5 block text-xs font-semibold text-[#171411] sm:text-sm">
            {content.searchLabel}
          </label>
          <div className="flex min-h-9 items-center gap-2 rounded-lg border border-[#eee9e5] bg-white px-3 py-1.5 text-[#8c8279] sm:min-h-10 sm:px-4">
            <Search size={19} aria-hidden="true" />
            <input
              id="customer-service-search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder={content.searchPlaceholder}
              className="w-full bg-transparent text-sm outline-none placeholder:text-xs sm:text-base sm:placeholder:text-sm"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="mb-4 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        {isLoading ? (
          <div
            aria-hidden="true"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 9 }, (_, index) => (
              <CustomerCardSkeleton key={`customer-skeleton-${index}`} />
            ))}
          </div>
        ) : customers.docs.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {customers.docs.map((customer) => {
              const name = isRtl ? customer.nameAr : customer.nameEn;
              const role = isRtl ? customer.jobAr : customer.jobEn;
              const description = isRtl ? customer.descAr : customer.descEn;
              const phone = String(customer.phone ?? "").replace(/\D/g, "");
              const whatsapp = String(customer.whatsApp ?? "").replace(/\D/g, "");

              return (
                <article
                  key={customer.id}
                  className="flex h-full min-h-[182px] flex-col justify-between rounded-xl border border-[#eee9e5] bg-white p-3.5 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-4"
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
                        <h2 className="text-xs font-bold text-[#171411] sm:text-sm">
                          {name}
                        </h2>
                        <p className="mt-1 text-[10px] leading-4 text-[#8c8c8c] sm:text-[11px]">
                          {role}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 w-[90%] text-[12px] leading-[1.7] text-[#424242] sm:text-sm">
                      {description}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <a
                      href={`tel:+${phone}`}
                      className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#73583e] px-1 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833] sm:text-xs"
                    >
                      <Send size={12} aria-hidden="true" />
                      <span>{content.contact}</span>
                    </a>
                    <a
                      href={`https://wa.me/${whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#c9a56d] px-2 text-xs font-semibold text-[#a98751] transition-colors hover:bg-[#fbf7f1] sm:text-xs"
                    >
                      <WhatsAppIcon />
                      <span>{content.whatsapp}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-[#8c8279]">
            {content.emptyState}
          </p>
        )}

        {customers.totalPages > 1 && (
          <nav
            aria-label={content.paginationLabel}
            className="mt-7 flex items-center justify-center gap-2"
            dir={isRtl ? "rtl" : "ltr"}
          >
            <button
              type="button"
              disabled={!customers.hasPrevPage || isLoading}
              onClick={() => setPage((current) => current - 1)}
              aria-label={content.previous}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#73583e] text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
            </button>
            {Array.from({ length: customers.totalPages }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  disabled={isLoading}
                  aria-current={page === pageNumber ? "page" : undefined}
                  className={`size-8 rounded-full text-xs ${
                    page === pageNumber
                      ? "bg-[#dcbc7f] font-bold text-[#33271c]"
                      : "text-[#8c8279] hover:bg-white"
                  } cursor-pointer disabled:cursor-not-allowed`}
                >
                  {pageNumber}
                </button>
              );
            })}
            <button
              type="button"
              disabled={!customers.hasNextPage || isLoading}
              onClick={() => setPage((current) => current + 1)}
              aria-label={content.next}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#dcbc7f] text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight size={16} className="rtl:rotate-180" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

function CustomerCardSkeleton() {
  return (
    <div className="flex min-h-[182px] animate-pulse flex-col justify-between rounded-xl border border-[#eee9e5] bg-white p-3.5 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-4">
      <div>
        <div className="flex items-center gap-3">
          <span className="size-10 shrink-0 rounded-md bg-[#eee9e5]" />
          <div className="flex-1">
            <span className="block h-3 w-24 rounded bg-[#eee9e5]" />
            <span className="mt-2 block h-2.5 w-32 rounded bg-[#f3f0ed]" />
          </div>
        </div>
        <div className="mt-4 w-[90%] space-y-2">
          <span className="block h-2.5 w-full rounded bg-[#f3f0ed]" />
          <span className="block h-2.5 w-full rounded bg-[#f3f0ed]" />
          <span className="block h-2.5 w-3/4 rounded bg-[#f3f0ed]" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="h-8 flex-1 rounded-md bg-[#eee9e5]" />
        <span className="h-8 flex-1 rounded-md bg-[#f3f0ed]" />
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9.5 19C14.7468 19 19 14.7468 19 9.5C19 4.25315 14.7468 0 9.5 0C4.25315 0 0 4.25315 0 9.5C0 10.81 0.266 12.0583 0.7448 13.1936C1.00985 13.8206 1.1419 14.1341 1.159 14.3716C1.17515 14.6091 1.10485 14.8694 0.9652 15.3909L0 19L3.60905 18.0348C4.1306 17.8951 4.3909 17.8258 4.6284 17.841C4.8659 17.8581 5.1794 17.9901 5.8064 18.2552C6.97552 18.7476 8.23142 19.0008 9.5 19Z"
        fill="#AA8D58"
      />
      <path
        d="M6.25852 9.85815L7.08597 8.8312C7.43462 8.398 7.86497 7.9952 7.90012 7.4176C7.90772 7.27225 7.80512 6.61865 7.60087 5.3105C7.52012 4.79655 7.03942 4.75 6.62427 4.75C6.08277 4.75 5.81202 4.75 5.54317 4.8735C5.20307 5.02835 4.85442 5.4644 4.77747 5.83015C4.71667 6.1199 4.76227 6.3199 4.85252 6.7184C5.23442 8.41225 6.13217 10.0852 7.52297 11.4769C8.91472 12.8677 10.5877 13.7655 12.2825 14.1474C12.6815 14.2374 12.88 14.283 13.1698 14.2225C13.5353 14.1463 13.9714 13.7966 14.1274 13.4564C14.2499 13.187 14.25 12.9174 13.6894 12.3756C13.1698 11.9595 11.7277 11.0922 11.5823 11.0998C11.0057 11.134 10.6019 11.5656 10.1687 11.9139L9.14177 12.7404"
        fill="white"
      />
      <path
        d="M6.25852 9.85815L7.08597 8.8312C7.43462 8.398 7.86497 7.9952 7.90012 7.4176C7.90772 7.27225 7.80512 6.61865 7.60087 5.3105C7.52012 4.79655 7.03942 4.75 6.62427 4.75C6.08277 4.75 5.81202 4.75 5.54317 4.8735C5.20307 5.02835 4.85442 5.4644 4.77747 5.83015C4.71667 6.1199 4.76227 6.3199 4.8525 6.7183C5.23442 8.4121 6.132 10.0854 7.5228 11.4769C8.9144 12.8685 10.5875 13.7661 12.2818 14.1475C12.6814 14.2375 12.8803 14.2831 13.1701 14.2225C13.5356 14.1463 13.971 13.7961 14.1269 13.4564C14.25 13.187 14.2501 12.917 13.6895 12.3756C13.1698 11.9594 11.7278 11.0922 11.5823 11.0998C11.0057 11.134 10.6019 11.5653 10.1687 11.9139L9.14177 12.7404"
        stroke="white"
      />
    </svg>
  );
}
