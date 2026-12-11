"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@payloadcms/ui";

export function AccountAvatar() {
  const { user } = useAuth();
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (!user?.avatar) {
      setImageUrl("");
      return;
    }

    const avatarId =
      typeof user.avatar === "object" ? user.avatar.id : user.avatar;

    if (typeof user.avatar === "object" && user.avatar.url) {
      setImageUrl(user.avatar.url);
      return;
    }

    fetch(`/api/media/${avatarId}?depth=0`)
      .then((response) => (response.ok ? response.json() : null))
      .then((media) => setImageUrl(media?.url || ""))
      .catch(() => setImageUrl(""));
  }, [user?.avatar]);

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
      <img
        src={imageUrl}
        alt=""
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
