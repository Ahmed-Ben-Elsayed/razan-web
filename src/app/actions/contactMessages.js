"use server";

import config from "@payload-config";
import { getPayload } from "payload";
import {
  getCountryCallingCode,
  isSupportedCountry,
} from "libphonenumber-js";

const getFormText = (value) =>
  typeof value === "string" ? value.trim() : "";

async function saveContactSubmission(collection, formData) {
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
    (collection === "complaints" && !service) ||
    !message ||
    service.length > 120 ||
    message.length > 5000
  ) {
    return { status: "invalid" };
  }

  const callingCode = getCountryCallingCode(phoneCountry);
  const normalizedPhone = `+${callingCode} ${phone.replace(/\D/g, "")}`;

  try {
    const payload = await getPayload({ config });
    const typeField =
      collection === "complaints" ? "feedbackType" : "service";
    await payload.create({
      collection,
      data: {
        name,
        email,
        phone: normalizedPhone,
        [typeField]: service,
        message,
        status: "new",
      },
      overrideAccess: true,
    });

    return { status: "success" };
  } catch (error) {
    console.error(
      collection === "complaints"
        ? "Unable to save complaint or feedback."
        : "Unable to save contact form message.",
      error,
    );
    return { status: "error" };
  }
}

export async function sendContactMessage(_previousState, formData) {
  return saveContactSubmission("contact-messages", formData);
}

export async function sendComplaint(_previousState, formData) {
  return saveContactSubmission("complaints", formData);
}
