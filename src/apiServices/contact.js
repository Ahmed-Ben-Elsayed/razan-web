import config from "@payload-config";
import { getPayload } from "payload";

export const GetContactData = async ({ locale = "ar" } = {}) => {
  if (locale !== "ar" && locale !== "en") {
    throw new TypeError("Contact locale must be Arabic or English.");
  }

  const payload = await getPayload({ config });

  try {
    return await payload.findGlobal({
      slug: "contact",
      depth: 0,
      locale: "all",
    });
  } catch (error) {
    console.error("Unable to load contact information.", error);
    return null;
  }
};
