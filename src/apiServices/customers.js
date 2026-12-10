import config from "@payload-config";
import { getPayload } from "payload";

export const GetCustomers = async (homeOnly = false) => {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "customers",
    where: {
      and: [
        { isActive: { equals: true } },
        ...(homeOnly ? [{ showInHome: { equals: true } }] : []),
      ],
    },
    sort: "-createdAt",
    pagination: false,
  });

  return result.docs.map((customer) => ({
    id: customer.id,
    nameAr: customer.nameAr,
    nameEn: customer.nameEn,
    jobAr: customer.jobAr,
    jobEn: customer.jobEn,
    descAr: customer.descAr,
    descEn: customer.descEn,
    whatsApp: customer.whatsApp,
    phone: customer.phone,
  }));
};

export const GetAllCustomers = async (page = 1, search = "") => {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("Customer page must be a positive integer.");
  }
  if (typeof search !== "string") {
    throw new TypeError("Customer search must be a string.");
  }

  const payload = await getPayload({ config });
  const term = search.trim();
  const res = await payload.find({
    collection: "customers",
    where: {
      and: [
        {
          isActive: {
            equals: true,
          },
        },
        ...(term
          ? [
              {
                or: [
                  { nameAr: { contains: term } },
                  { nameEn: { contains: term } },
                  { jobAr: { contains: term } },
                  { jobEn: { contains: term } },
                  { descAr: { contains: term } },
                  { descEn: { contains: term } },
                ],
              },
            ]
          : []),
      ],
    },
    limit: 6,
    page,
    pagination: true,
    sort: "-createdAt",
  });
  return {
    docs: res.docs.map((customer) => ({
      id: customer.id,
      nameAr: customer.nameAr,
      nameEn: customer.nameEn,
      jobAr: customer.jobAr,
      jobEn: customer.jobEn,
      descAr: customer.descAr,
      descEn: customer.descEn,
      phone: customer.phone,
      whatsApp: customer.whatsApp,
    })),
    page: res.page,
    totalPages: res.totalPages,
    hasPrevPage: res.hasPrevPage,
    hasNextPage: res.hasNextPage,
  };
};
