"use client";

import { useEffect } from "react";
import {
  WETRAVEL_CHECKOUT_SCRIPT,
  WETRAVEL_ENV,
  wetravelCheckoutEmbedUrl,
} from "@/lib/wetravel";
import styles from "./WeTravelBookButton.module.css";

type WeTravelBookButtonProps = {
  href: string;
  label: string;
  uuid?: string;
  uid?: string;
  className?: string;
};

let scriptLoading: Promise<void> | null = null;

function ensureCheckoutScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (scriptLoading) return scriptLoading;

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${WETRAVEL_CHECKOUT_SCRIPT}"]`,
  );
  if (existing) return Promise.resolve();

  scriptLoading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = WETRAVEL_CHECKOUT_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("WeTravel checkout script failed"));
    document.body.appendChild(script);
  });

  return scriptLoading;
}

/**
 * Renders a Vibra-styled Book Now control.
 * When WeTravel embed uuid/uid are set (from Promote → Embed), checkout opens
 * as an overlay. Otherwise it falls back to the trip booking URL.
 */
export function WeTravelBookButton({
  href,
  label,
  uuid,
  uid,
  className,
}: WeTravelBookButtonProps) {
  const canEmbed = Boolean(uuid?.trim());

  useEffect(() => {
    if (!canEmbed) return;
    void ensureCheckoutScript().catch(() => {
      /* fallback link still works */
    });
  }, [canEmbed]);

  const classes = [styles.button, className].filter(Boolean).join(" ");

  if (canEmbed && uuid) {
    return (
      <button
        type="button"
        className={`wtrvl-checkout_button ${classes}`}
        data-env={WETRAVEL_ENV}
        data-version="v0.3"
        data-uid={uid || undefined}
        data-uuid={uuid}
        // WeTravel's script reads the href attribute on the button node
        {...{ href: wetravelCheckoutEmbedUrl(uuid) }}
      >
        {label}
      </button>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  );
}
