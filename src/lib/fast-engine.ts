// Prebuilt high-speed compute engine (WebAssembly) with transparent fallback.
//
// - No static imports: the production build never depends on it.
// - Browser-only loading via a native ES-module script tag.
// - Every helper returns null when the engine is unavailable, so callers
//   seamlessly fall back to the built-in implementation.

import { asset } from "./asset";

declare global {
  interface Window {
    __lingoFast?: {
      wf_score: (target: string, heard: string) => number;
      wf_pick: (len: number, n: number, seed: string) => unknown;
      wf_norm: (s: string) => string;
      wf_lev: (a: string, b: string) => number;
      wf_next: (box: number, nowMs: number) => number;
    };
  }
}

let fast = false;
let readyP: Promise<boolean> | null = null;

/** True once the high-speed engine has loaded. */
export function isFast(): boolean {
  return fast;
}

/** Starts loading the engine (safe to call repeatedly, or during SSR). */
export function fastReady(): Promise<boolean> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.resolve(false);
  }
  if (window.__lingoFast) {
    fast = true;
    return Promise.resolve(true);
  }
  if (readyP) return readyP;
  readyP = new Promise((resolve) => {
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      fast = ok && !!window.__lingoFast;
      resolve(fast);
    };
    try {
      const timer = setTimeout(() => finish(!!window.__lingoFast), 5000);
      window.addEventListener(
        "lingo-fast",
        () => {
          clearTimeout(timer);
          finish(true);
        },
        { once: true }
      );
      const s = document.createElement("script");
      s.type = "module";
      s.textContent =
        "import init,*as W from'" + asset("/wasm/lingo_core.js") + "';" +
        "init().then(()=>{window.__lingoFast=W;" +
        "window.dispatchEvent(new Event('lingo-fast'));}).catch(()=>{});";
      document.head.appendChild(s);
      setTimeout(() => finish(!!window.__lingoFast), 7000);
    } catch {
      finish(false);
    }
  });
  return readyP;
}

function api() {
  try {
    return typeof window !== "undefined" ? window.__lingoFast ?? null : null;
  } catch {
    return null;
  }
}

/** 0–100 pronunciation score, or null when the engine isn't ready. */
export function wfScore(target: string, heard: string): number | null {
  try {
    const m = api();
    if (!m) return null;
    const v = m.wf_score(target, heard);
    return typeof v === "number" ? v : null;
  } catch {
    return null;
  }
}

/** Deterministic pick of indices, or null when the engine isn't ready. */
export function wfPick(len: number, n: number, seed: string): number[] | null {
  try {
    const m = api();
    if (!m) return null;
    const v = m.wf_pick(len, n, seed) as unknown;
    if (!Array.isArray(v)) return null;
    return (v as unknown[]).map((x) => Number(x));
  } catch {
    return null;
  }
}
