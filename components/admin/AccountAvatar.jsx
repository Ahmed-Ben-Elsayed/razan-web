"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useAuth } from "@payloadcms/ui";

export function AccountAvatar() {
  const { user } = useAuth();
  const avatar = user?.avatar;
  const avatarId =
    avatar && typeof avatar === "object" ? avatar.id : avatar;
  const avatarIdString =
    typeof avatarId === "string" || typeof avatarId === "number"
      ? String(avatarId)
      : "";
  const directImageUrl =
    avatar && typeof avatar === "object" && typeof avatar.url === "string"
      ? avatar.url
      : "";
  const [fetchedAvatar, setFetchedAvatar] = useState({ id: "", url: "" });

  useEffect(() => {
    if (!avatarIdString || directImageUrl) return;

    const controller = new AbortController();
    fetch(`/api/media/${encodeURIComponent(avatarIdString)}?depth=0`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Avatar request failed with status ${response.status}.`);
        }
        return response.json();
      })
      .then((media) => {
        setFetchedAvatar({
          id: avatarIdString,
          url: typeof media?.url === "string" ? media.url : "",
        });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load account avatar.", error);
        setFetchedAvatar({ id: avatarIdString, url: "" });
      });

    return () => controller.abort();
  }, [avatarIdString, directImageUrl]);

  const imageUrl =
    directImageUrl ||
    (fetchedAvatar.id === avatarIdString ? fetchedAvatar.url : "");

  const label = user?.name || user?.email || "Razan";
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  if (imageUrl) {
    return (
      <Image
        src={imageUrl}
        alt=""
        width={32}
        height={32}
        unoptimized
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />
    );
  }

  return (
    <span
      aria-label={label}
      style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#705234",
        color: "#fff",
        fontSize: 12,
        fontWeight: 700,
      }}
    >
      {initials}
    </span>
  );
}
