"use client";

import { useSyncExternalStore } from "react";

export type ConsentStatus = "pending" | "accepted" | "declined";

const CONSENT_STORAGE_KEY = "add_creatives_cookie_consent";
const consentListeners = new Set<() => void>();

function notifyListeners() {
  consentListeners.forEach((fn) => fn());
}

function subscribeConsent(callback: () => void): () => void {
  consentListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    consentListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getConsentSnapshot(): ConsentStatus {
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "accepted" || saved === "declined") {
      return saved;
    }
  } catch {
    // Ignore storage limitations
  }
  return "pending";
}

function emptySubscribe(): () => void {
  return () => {};
}

export function useCookieConsent() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const status = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    (): ConsentStatus => "pending"
  );

  const updateConsent = (next: Exclude<ConsentStatus, "pending">) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, next);
    } catch {
      // Ignore storage limitations
    }
    notifyListeners();
  };

  return {
    status,
    mounted,
    acceptCookies: () => updateConsent("accepted"),
    declineCookies: () => updateConsent("declined"),
  };
}
