"use server";

import config from "@payload-config";
import { getPayload } from "payload";
import {
  getCountryCallingCode,
  isSupportedCountry,
} from "libphonenumber-js";

const getFormText = (value) =>
  typeof value === "string" ? value.trim() : "";

export async function sendContactMessage(_previousState, formData) {
  const name = getFormText(formData.get("name"));
  const email = getFormText(formData.get("email"));
  const phone = getFormText(formData.get("phone"));
  const phoneCountry = getFormText(formData.get("phoneCountry")).toUpperCase();
  const service = getFormText(formData.get("service"));
  const message = getFormText(formData.get("message"));
  const honeypot = getFormText(formData.get("companyWebsite"));

  if (
    honeypot ||
    name.length < 2 ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !isSupportedCountry(phoneCountry) ||
    !/^[\d\s().-]+$/.test(phone) ||
    phone.replace(/\D/g, "").length < 4 ||
    phone.replace(/\D/g, "").length > 15 ||
    !service ||
    service.length > 120 ||
    message.length > 5000
  ) {
    return { status: "invalid" };
  }

  const callingCode = getCountryCallingCode(phoneCountry);
  const normalizedPhone = `+${callingCode} ${phone.replace(/\D/g, "")}`;

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "contact-messages",
      data: {
        name,
        email,
        phone: normalizedPhone,
        phoneCountry,
        service,
        message,
        status: "new",
      },
      overrideAccess: true,
    });

    return { status: "success" };
  } catch (error) {
    console.error("Unable to save contact form message.", error);
    return { status: "error" };
  }
}
