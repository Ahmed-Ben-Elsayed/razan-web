"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Headset, Search, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function CustomerServiceTeam({ locale, content }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 9;
  const filteredAgents = useMemo(
    () => content.agents.filter((agent) => `${agent.name} ${agent.role} ${agent.description}`.toLowerCase().includes(query.trim().toLowerCase())),
    [content.agents, query],
  );
  const pageCount = Math.max(1, Math.ceil(filteredAgents.length / pageSize));
  const visibleAgents = filteredAgents.slice((page - 1) * pageSize, page * pageSize);

  function updateQuery(value) {
    setQuery(value);
    setPage(1);
  }

  return (
    <section id="customer-service-team" className="bg-[#fcf9f7] px-4 pb-14 pt-3 sm:px-6 lg:px-8" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="mx-auto max-w-6xl">
        <label className="mx-auto mb-7 flex max-w-md items-center gap-2 rounded-md border border-[#eee9e5] bg-white px-3 py-2 text-[#8c8279]">
          <Search size={15} aria-hidden="true" />
          <input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder={content.searchPlaceholder} aria-label={content.searchLabel} className="w-full bg-transparent text-xs outline-none" />
        </label>

        {visibleAgents.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleAgents.map((agent, index) => (
              <article key={`${agent.id}-${index}`} className="flex h-full min-h-[182px] flex-col justify-between rounded-xl border border-[#eee9e5] bg-white p-3.5 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-4" dir={locale === "ar" ? "rtl" : "ltr"}>
                <div>
                  <div className="flex items-center justify-start gap-3">
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[#eee9e5] text-[#d4ad67]"><Headset size={26} strokeWidth={1.8} /></span>
                    <div className="min-w-0 text-start">
                      <h2 className="text-xs font-bold text-[#171411] sm:text-sm">{agent.name}</h2>
                      <p className="mt-1 text-[10px] leading-4 text-[#8c8c8c] sm:text-[11px]">{agent.role}</p>
                    </div>
                  </div>
                  <p className="mt-3 w-[90%] text-[12px] leading-[1.7] text-[#424242] sm:text-sm">{agent.description}</p>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Link href="/contact" className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#73583e] px-1 text-xs font-semibold text-white transition-colors hover:bg-[#5f4833] sm:text-xs">
                    <Send size={12} aria-hidden="true" />
                    <span>{content.contact}</span>
                  </Link>
                  <a href="https://wa.me/966573784770" className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#c9a56d] px-2 text-xs font-semibold text-[#a98751] transition-colors hover:bg-[#fbf7f1] sm:text-xs">
                    <WhatsAppIcon />
                    <span>{content.whatsapp}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-[#8c8279]">{content.emptyState}</p>
        )}

        {pageCount > 1 && (
          <nav aria-label={content.paginationLabel} className="mt-7 flex items-center justify-center gap-2" dir={locale === "ar" ? "rtl" : "ltr"}>
            <button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} aria-label={content.previous} className="flex size-8 items-center justify-center rounded-full bg-[#73583e] text-white disabled:opacity-35"><ChevronLeft size={16} aria-hidden="true" /></button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
              <button key={pageNumber} type="button" onClick={() => setPage(pageNumber)} aria-current={page === pageNumber ? "page" : undefined} className={`size-8 rounded-full text-xs ${page === pageNumber ? "bg-[#dcbc7f] font-bold text-[#33271c]" : "text-[#8c8279] hover:bg-white"}`}>{pageNumber}</button>
            ))}
            <button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} aria-label={content.next} className="flex size-8 items-center justify-center rounded-full bg-[#dcbc7f] text-white disabled:opacity-35"><ChevronRight size={16} aria-hidden="true" /></button>
          </nav>
        )}
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M9.5 19C14.7468 19 19 14.7468 19 9.5C19 4.25315 14.7468 0 9.5 0C4.25315 0 0 4.25315 0 9.5C0 10.81 0.266 12.0583 0.7448 13.1936C1.00985 13.8206 1.1419 14.1341 1.159 14.3716C1.17515 14.6091 1.10485 14.8694 0.9652 15.3909L0 19L3.60905 18.0348C4.1306 17.8951 4.3909 17.8258 4.6284 17.841C4.8659 17.8581 5.1794 17.9901 5.8064 18.2552C6.97552 18.7476 8.23142 19.0008 9.5 19Z" fill="#AA8D58" />
      <path d="M6.25852 9.85815L7.08597 8.8312C7.43462 8.398 7.86497 7.9952 7.90012 7.4176C7.90772 7.27225 7.80512 6.61865 7.60087 5.3105C7.52012 4.79655 7.03942 4.75 6.62427 4.75C6.08277 4.75 5.81202 4.75 5.54317 4.8735C5.20307 5.02835 4.85442 5.4644 4.77747 5.83015C4.71667 6.1199 4.76227 6.3194 4.85252 6.7184C5.23442 8.41225 6.13217 10.0852 7.52297 11.4769C8.91472 12.8677 10.5877 13.7655 12.2825 14.1474C12.6815 14.2376 12.88 14.2832 13.1698 14.2225C13.5355 14.1464 13.9715 13.7966 14.1274 13.4568C14.2499 13.1879 14.2499 12.9174 13.6894 12.3756C13.1698 11.9595 11.7277 11.0922 11.5823 11.0998C11.0057 11.134 10.6019 11.5656 10.1687 11.9139L9.14177 12.7404" fill="white" />
      <path d="M6.25852 9.85815L7.08597 8.8312C7.43462 8.398 7.86497 7.9952 7.90012 7.4176C7.90772 7.27225 7.80512 6.61865 7.60087 5.3105C7.52012 4.79655 7.03942 4.75 6.62427 4.75C6.08277 4.75 5.81202 4.75 5.54317 4.8735C5.20307 5.02835 4.85442 5.4644 4.77747 5.83015C4.71667 6.1199 4.76227 6.3199 4.85252 6.7184C5.23442 8.41225 6.13217 10.0852 7.52297 11.4769C8.91472 12.8677 10.5877 13.7655 12.2825 14.1474C12.6815 14.2376 12.88 14.2832 13.1698 14.2225C13.5355 14.1465 13.9714 13.7966 14.1274 13.4568C14.2499 13.1879 14.2499 12.9174 13.6894 12.3756C13.1698 11.9595 11.7277 11.0922 11.5823 11.0998C11.0057 11.134 10.6019 11.5655 10.1687 11.9139L9.14177 12.7404" stroke="white" />
    </svg>
  );
}
