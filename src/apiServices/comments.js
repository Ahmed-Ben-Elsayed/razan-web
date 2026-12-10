"use server";
import config from "@payload-config";
import { getPayload } from "payload";
export const AddComment = async (formData) => {
  const name = String(formData.get("name") || "").trim();
  const job = String(formData.get("job") || "").trim();
  const commentText = String(formData.get("comment") || "").trim();
  const imageValue = formData.get("image");
  const image = imageValue instanceof File && imageValue.size > 0 ? imageValue : undefined;
  const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

  if (!name || name.length > 100 || !job || job.length > 100 || commentText.length < 10 || commentText.length > 2000) {
    throw new Error("تأكد من إدخال الاسم والوظيفة والتعليق.");
  }

  if (image && (!allowedImageTypes.has(image.type) || image.size > 3 * 1024 * 1024)) {
    throw new Error("ارفع صورة بصيغة JPG أو PNG أو WebP وبحجم لا يتجاوز 3 ميجابايت.");
  }

  const payload = await getPayload({ config });
  await payload.create({
    collection: "comments",
    data: {
      name,
      job,
      comment: commentText,
      isPublished: false,
    },
    file: image
      ? {
          data: Buffer.from(await image.arrayBuffer()),
          mimetype: image.type,
          name: image.name,
          size: image.size,
        }
      : undefined,
    overrideAccess: true,
  });

  return { success: true };
};

export const getComments = async (homeOnly = false) => {
  const payload = await getPayload({ config });
  const comments = await payload.find({
    collection: "comments",
    where: {
      and: [
        { isPublished: { equals: true } },
        ...(homeOnly ? [{ showInHome: { equals: true } }] : []),
      ],
    },
    pagination: false,
  });
  return comments.docs;
};