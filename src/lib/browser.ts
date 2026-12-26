"use client";
import { useCallback, useSyncExternalStore } from "react";

// Browser-only state (localStorage, navigator) is exposed through
// useSyncExternalStore so server and client markup stay in sync: on the server
// each hook returns its fallback, then React re-reads the real value after
// hydration. Components never call setState from an effect for these values.

const CHANGE_EVENT = "lf:browser-store";

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStored(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {}
  notify();
}

function subscribeStored(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

export function useStoredValue(key: string): string | null {
  return useSyncExternalStore(subscribeStored, () => readStored(key), () => null);
}

function subscribeOnline(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

export function useOnline(): boolean {
  return useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
}

export function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (cb: () => void) => {
      const mq = window.matchMedia?.(query);
      if (!mq) return () => {};
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    [query]
  );
  const getSnapshot = useCallback(() => window.matchMedia?.(query).matches ?? false, [query]);
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

const noopSubscribe = () => () => {};

/** A value that only exists in the browser (e.g. user agent). Returns
 *  `serverValue` during SSR and on the hydration pass. */
export function useClientValue<T>(get: () => T, serverValue: T): T {
  return useSyncExternalStore(noopSubscribe, get, () => serverValue);
}
