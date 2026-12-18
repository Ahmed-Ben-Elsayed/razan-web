"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@payloadcms/ui";
import { Volume2, VolumeX } from "lucide-react";
import Link from "next/link";

const pollingInterval = 15000;
const notificationCollections = [
  {
    key: "messages",
    slug: "contact-messages",
    arLabel: "الرسائل الواردة",
    enLabel: "Incoming messages",
    arNewLabel: "رسائل جديدة",
    enNewLabel: "new messages",
    arArrived: "وصلت رسائل جديدة",
    enArrived: "New messages arrived",
  },
  {
    key: "complaints",
    slug: "complaints",
    arLabel: "الشكاوى والملاحظات",
    enLabel: "Complaints and feedback",
    arNewLabel: "شكاوى جديدة",
    enNewLabel: "new complaints",
    arArrived: "وصلت شكوى أو ملاحظة جديدة",
    enArrived: "A new complaint or feedback arrived",
  },
];

export function ContactMessagesNotification() {
  const { i18n } = useTranslation();
  const [unreadCounts, setUnreadCounts] = useState({ messages: 0, complaints: 0 });
  const [notification, setNotification] = useState(null);
  const [collectionErrors, setCollectionErrors] = useState({});
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundError, setSoundError] = useState(false);
  const audioContext = useRef(null);
  const previousCounts = useRef({ messages: null, complaints: null });
  const previousLatest = useRef({ messages: null, complaints: null });
  const errorWasLogged = useRef({});
  const hasError = Object.values(collectionErrors).some(Boolean);
  const isArabic =
    typeof i18n.language === "string" &&
    i18n.language.toLowerCase().startsWith("ar");

  async function toggleSound() {
    if (soundEnabled) {
      if (audioContext.current) {
        await audioContext.current.close();
        audioContext.current = null;
      }
      setSoundEnabled(false);
      setSoundError(false);
      return;
    }

    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      setSoundError(true);
      return;
    }

    try {
      const context = new AudioContextConstructor();
      audioContext.current = context;
      await context.resume();
      if (context.state !== "running") {
        throw new Error("The browser did not allow notification audio.");
      }
      setSoundEnabled(true);
      setSoundError(false);
    } catch (error) {
      console.error("Unable to enable notification sound.", error);
      await audioContext.current?.close();
      audioContext.current = null;
      setSoundEnabled(false);
      setSoundError(true);
    }
  }

  useEffect(() => {
    if (!soundEnabled || audioContext.current) return undefined;

    async function unlockNotificationSound() {
      window.removeEventListener("pointerdown", unlockNotificationSound);
      window.removeEventListener("keydown", unlockNotificationSound);

      const AudioContextConstructor =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) {
        setSoundEnabled(false);
        setSoundError(true);
        return;
      }

      try {
        const context = new AudioContextConstructor();
        audioContext.current = context;
        await context.resume();
        if (context.state !== "running") {
          throw new Error("The browser did not allow notification audio.");
        }
        setSoundError(false);
      } catch (error) {
        console.error("Unable to start notification sound.", error);
        await audioContext.current?.close();
        audioContext.current = null;
        setSoundEnabled(false);
        setSoundError(true);
      }
    }

    window.addEventListener("pointerdown", unlockNotificationSound, { once: true });
    window.addEventListener("keydown", unlockNotificationSound, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockNotificationSound);
      window.removeEventListener("keydown", unlockNotificationSound);
    };
  }, [soundEnabled]);

  function playNotificationSound() {
    const context = audioContext.current;
    if (!context || context.state !== "running") return;

    const startAt = context.currentTime;
    [880, 1174].forEach((frequency, index) => {
      const start = startAt + index * 0.16;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.15);
    });
  }

  useEffect(() => {
    let active = true;

    async function checkCollection(collection) {
      try {
        const response = await fetch(
          `/api/${collection.slug}?where%5Bstatus%5D%5Bequals%5D=new&limit=1&depth=0&sort=-createdAt`,
          {
            cache: "no-store",
            credentials: "same-origin",
            headers: { Accept: "application/json" },
          },
        );

        if (!response.ok) {
          throw new Error(
            `${collection.slug} notification request failed (${response.status}).`,
          );
        }

        const result = await response.json();
        if (typeof result.totalDocs !== "number" || !Array.isArray(result.docs)) {
          throw new TypeError(
            `${collection.slug} notification response has an invalid shape.`,
          );
        }
        if (!active) return;

        const latest = result.docs[0];
        const previous = previousLatest.current[collection.key];
        const hasNewLatest =
          latest &&
          previous &&
          latest.id !== previous.id &&
          new Date(latest.createdAt).getTime() >
            new Date(previous.createdAt).getTime();
        const countDelta =
          previousCounts.current[collection.key] === null
            ? 0
            : result.totalDocs - previousCounts.current[collection.key];

        if (countDelta > 0 || hasNewLatest) {
          const newCount = Math.max(countDelta, 1);
          setNotification((current) => ({
            ...current,
            [collection.key]: (current?.[collection.key] || 0) + newCount,
          }));
          playNotificationSound();
        }

        previousCounts.current[collection.key] = result.totalDocs;
        previousLatest.current[collection.key] = latest
          ? { id: latest.id, createdAt: latest.createdAt }
          : null;
        setUnreadCounts((current) => ({
          ...current,
          [collection.key]: result.totalDocs,
        }));
        setCollectionErrors((current) => ({ ...current, [collection.key]: false }));
        errorWasLogged.current[collection.key] = false;
      } catch (error) {
        if (!active) return;
        setCollectionErrors((current) => ({ ...current, [collection.key]: true }));
        if (!errorWasLogged.current[collection.key]) {
          console.error(`Unable to refresh ${collection.slug} notifications.`, error);
          errorWasLogged.current[collection.key] = true;
        }
      }
    }

    const checkCollections = () =>
      Promise.all(notificationCollections.map(checkCollection));

    checkCollections();
    const intervalId = window.setInterval(checkCollections, pollingInterval);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      if (audioContext.current) {
        void audioContext.current.close();
        audioContext.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!notification || !Object.values(notification).some(Boolean)) return undefined;
    const timeoutId = window.setTimeout(() => setNotification(null), 8000);
    return () => window.clearTimeout(timeoutId);
  }, [notification]);

  return (
    <div style={{ padding: "8px 12px" }}>
      {notificationCollections.map((collection) => {
        const unreadCount = unreadCounts[collection.key];
        const label = isArabic ? collection.arLabel : collection.enLabel;
        const newLabel = isArabic ? collection.arNewLabel : collection.enNewLabel;
        return (
          <Link
            key={collection.key}
            href={`/admin/collections/${collection.slug}`}
            aria-label={`${label}, ${unreadCount} ${newLabel}`}
            style={{
              alignItems: "center",
              color: "var(--theme-text)",
              display: "flex",
              fontSize: 13,
              gap: 8,
              justifyContent: "space-between",
              textDecoration: "none",
            }}
          >
            <span>{label}</span>
            {unreadCount > 0 ? (
              <span
                aria-label={`${unreadCount} ${newLabel}`}
                style={{
                  background: "#a33b2f",
                  borderRadius: 999,
                  color: "#fff",
                  fontSize: 11,
                  lineHeight: "20px",
                  minWidth: 22,
                  padding: "0 6px",
                  textAlign: "center",
                }}
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            ) : null}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundEnabled}
        style={{
          alignItems: "center",
          background: "transparent",
          border: 0,
          color: "var(--theme-text)",
          cursor: "pointer",
          display: "flex",
          fontSize: 12,
          gap: 7,
          marginTop: 8,
          padding: 0,
        }}
      >
        {soundEnabled ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
        {soundEnabled
          ? isArabic
            ? "إيقاف صوت الإشعارات"
            : "Turn off notification sound"
          : isArabic
            ? "تفعيل صوت الإشعارات"
            : "Enable notification sound"}
      </button>
      {soundError ? (
        <p role="status" style={{ color: "#a33b2f", fontSize: 11, margin: "6px 0 0" }}>
          {isArabic ? "تعذر تفعيل الصوت في هذا المتصفح" : "Could not enable sound in this browser"}
        </p>
      ) : null}
      {hasError ? (
        <p role="status" style={{ color: "#a33b2f", fontSize: 11, margin: "6px 0 0" }}>
          {isArabic ? "تعذر تحديث الإشعارات" : "Notifications could not refresh"}
        </p>
      ) : null}
      {notification && Object.values(notification).some(Boolean) ? (
        <div
          aria-live="assertive"
          role="alert"
          style={{
            alignItems: "center",
            background: "var(--theme-elevation-100)",
            border: "1px solid var(--theme-elevation-300)",
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(0,0,0,.2)",
            color: "var(--theme-text)",
            display: "flex",
            gap: 12,
            insetInlineEnd: 20,
            maxWidth: 360,
            padding: "14px 16px",
            position: "fixed",
            top: 20,
            zIndex: 10000,
          }}
        >
          <div style={{ display: "grid", gap: 6 }}>
            {notificationCollections.map((collection) => {
              const count = notification[collection.key];
              if (!count) return null;
              const label = isArabic ? collection.arArrived : collection.enArrived;
              return (
                <div key={collection.key}>
                  <span>
                    {isArabic && collection.key === "messages"
                      ? count === 1
                        ? "وصلت رسالة جديدة"
                        : `وصلت ${count} رسائل جديدة`
                      : isArabic
                        ? label
                        : count === 1 && collection.key === "messages"
                          ? "A new message arrived"
                          : collection.key === "messages"
                            ? `${count} new messages arrived`
                            : label}
                  </span>{" "}
                  <Link
                    href={`/admin/collections/${collection.slug}`}
                    style={{ color: "var(--theme-text)", fontWeight: 600, whiteSpace: "nowrap" }}
                  >
                    {isArabic ? "عرض" : "View"}
                  </Link>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            aria-label={isArabic ? "إغلاق الإشعار" : "Dismiss notification"}
            style={{
              background: "transparent",
              border: 0,
              color: "var(--theme-text)",
              cursor: "pointer",
              fontSize: 18,
              lineHeight: 1,
              padding: 0,
            }}
          >
            ×
          </button>
        </div>
      ) : null}
    </div>
  );
}
