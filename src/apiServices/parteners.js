import config from "@payload-config";
import { getPayload } from "payload";
export async function getPartners() {
  const payload = await getPayload({ config });
  const resualt = await payload.find({
    collection: "partners",
    where: {
      isPublished: {
        equals: true,
      },
    },
  });
  return resualt.docs;
}
