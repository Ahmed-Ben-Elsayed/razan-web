import { Suspense } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { ScrollReveal } from "../../shared/ScrollMotion";
import { GetCustomers } from "@/apiServices/customers";
import { CustomersPagination } from "./CustomersPagination";

export async function Customers({ homeOnly = true, content = {} }) {
  const locale = await getLocale();
  const t = await getTranslations("Customers");
  const isRtl = locale === "ar";

  return (
    <section
      id="customers"
      aria-labelledby="customers-title"
      dir={isRtl ? "rtl" : "ltr"}
      className="mb-24 px-8 sm:mb-30 sm:px-6 lg:px-15"
    >
      <div className="mx-auto w-full max-w-7xl">
        <ScrollReveal className="mb-8 text-center sm:mb-9">
          <header>
            <h2
              id="customers-title"
              className="text-2xl font-bold leading-[1.5] text-[#171411] sm:text-3xl"
            >
              {content.title || t("title")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-[#687386] sm:text-sm">
              {content.description || t("description")}
            </p>
          </header>
        </ScrollReveal>

        <Suspense fallback={<CustomersSkeleton />}>
          <CustomersData
            homeOnly={homeOnly}
            isRtl={isRtl}
            contactLabel={content.contact || t("contact")}
            whatsappLabel={content.whatsapp || t("whatsapp")}
          />
        </Suspense>
      </div>
    </section>
  );
}

async function CustomersData({ homeOnly, isRtl, contactLabel, whatsappLabel }) {
  const customers = await GetCustomers(homeOnly);

  return (
    <CustomersPagination
      customers={customers}
      isRtl={isRtl}
      contactLabel={contactLabel}
      whatsappLabel={whatsappLabel}
    />
  );
}

function CustomersSkeleton() {
  return (
    <div
      aria-hidden="true"
      aria-busy="true"
      className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          className="flex h-full min-h-[182px] animate-pulse flex-col justify-between rounded-xl border border-[#eee9e5] bg-white p-3.5 shadow-[0_2px_4px_rgba(30,24,18,0.12)] sm:p-4"
        >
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
      ))}
    </div>
  );
}
