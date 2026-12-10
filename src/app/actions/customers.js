"use server";

import { GetAllCustomers } from "@/apiServices/customers";

export async function getCustomerPage(page, search) {
  return GetAllCustomers(page, search);
}
