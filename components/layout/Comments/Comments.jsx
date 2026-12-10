import { getComments } from "@/apiServices/comments";
import { CommentsClient } from "./CommentsClient";

export async function Comments({ locale, content, homeOnly = false }) {
  const comments = await getComments(homeOnly);

  return (
    <CommentsClient
      locale={locale}
      content={content}
      comments={comments.map(({ id, name, job, comment, url }) => ({
        id,
        name,
        job,
        comment,
        url,
      }))}
    />
  );
}
