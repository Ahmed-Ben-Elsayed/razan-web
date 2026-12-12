"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@payloadcms/ui";
import { Volume2, VolumeX } from "lucide-react";
import Link from "next/link";

const pollingInterval = 15000;

export function ContactMessagesNotification() {
  const { i18n } = useTranslation();
  const [unreadCount, setUnreadCount] = useState(0);
  const [notification, setNotification] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const audioContext = useRef(null);
  const previousCount = useRef(null);
  const previousLatest = useRef(null);
  const errorWasLogged = useRef(false);
  const isArabic =
    typeof i18n.language === "string" &&
    i18n.language.toLowerCase().startsWith("ar");

  async function toggleSound() {
    if (audioContext.current) {
      await audioContext.current.close();
      audioContext.current = null;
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

    async function checkForMessages() {
      try {
        const response = await fetch(
          "/api/contact-messages?where%5Bstatus%5D%5Bequals%5D=new&limit=1&depth=0&sort=-createdAt",
          {
            cache: "no-store",
            credentials: "same-origin",
            headers: { Accept: "application/json" },
          },
        );

        if (!response.ok) {
          throw new Error(`Contact message count request failed (${response.status}).`);
        }

        const result = await response.json();
        if (typeof result.totalDocs !== "number" || !Array.isArray(result.docs)) {
          throw new TypeError("Contact message count response has an invalid shape.");
        }
        if (!active) return;

        const latest = result.docs[0];
        const previous = previousLatest.current;
        const hasNewLatest =
          latest &&
          previous &&
          latest.id !== previous.id &&
          new Date(latest.createdAt).getTime() >
            new Date(previous.createdAt).getTime();
        const countDelta =
          previousCount.current === null
            ? 0
            : result.totalDocs - previousCount.current;

        if (countDelta > 0 || hasNewLatest) {
          setNotification(Math.max(countDelta, 1));
          playNotificationSound();
        }

        previousCount.current = result.totalDocs;
        previousLatest.current = latest
          ? { id: latest.id, createdAt: latest.createdAt }
          : null;
        setUnreadCount(result.totalDocs);
        setHasError(false);
        errorWasLogged.current = false;
      } catch (error) {
        if (!active) return;
        setHasError(true);
        if (!errorWasLogged.current) {
          console.error("Unable to refresh contact message notifications.", error);
          errorWasLogged.current = true;
        }
      }
    }

    checkForMessages();
    const intervalId = window.setInterval(checkForMessages, pollingInterval);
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
    if (!notification) return undefined;
    const timeoutId = window.setTimeout(() => setNotification(0), 8000);
    return () => window.clearTimeout(timeoutId);
  }, [notification]);

  return (
    <div style={{ padding: "8px 12px" }}>
      <Link
        href="/admin/collections/contact-messages"
        aria-label={
          isArabic
            ? `الرسائل الواردة، ${unreadCount} رسائل جديدة`
            : `Incoming messages, ${unreadCount} new`
        }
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
        <span>{isArabic ? "الرسائل الواردة" : "Incoming messages"}</span>
        {unreadCount > 0 ? (
          <span
            aria-label={isArabic ? "رسائل جديدة" : "New messages"}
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
      {notification > 0 ? (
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
          <span>
            {isArabic
              ? notification === 1
                ? "وصلت رسالة جديدة"
                : `وصلت ${notification} رسائل جديدة`
              : notification === 1
                ? "A new message arrived"
                : `${notification} new messages arrived`}
          </span>
          <Link
            href="/admin/collections/contact-messages"
            style={{ color: "var(--theme-text)", fontWeight: 600, whiteSpace: "nowrap" }}
          >
            {isArabic ? "عرض" : "View"}
          </Link>
          <button
            type="button"
            onClick={() => setNotification(0)}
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
