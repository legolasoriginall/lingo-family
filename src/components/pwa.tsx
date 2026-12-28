"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { asset } from "@/lib/asset";
import { useClientValue, useMedia, useStoredValue, writeStored } from "@/lib/browser";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/* ---------- shared install store (one deferred prompt for the whole app) ---------- */
let deferredPrompt: BIPEvent | null = null;
let installedFlag = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function isIosDevice() {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !(window as unknown as { MSStream?: unknown }).MSStream;
}

/** Triggers the real browser install prompt. Returns true if install started/accepted. */
export async function requestPwaInstall(): Promise<boolean> {
  if (typeof window === "undefined" || !deferredPrompt) return false;
  try {
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice && choice.outcome === "accepted") {
      deferredPrompt = null;
      installedFlag = true;
      emit();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function usePwaState() {
  const deferred = useSyncExternalStore(subscribe, () => deferredPrompt, () => null);
  const installed = useSyncExternalStore(subscribe, () => installedFlag, () => false);
  const standalone = useMedia("(display-mode: standalone)");
  const isIos = useClientValue(isIosDevice, false);
  return { deferred, installed: installed || standalone, isIos };
}

/* ---------- capture the install prompt the moment the chunk loads ---------- */
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e: Event) => {
    try { e.preventDefault(); } catch {}
    deferredPrompt = e as BIPEvent;
    emit();
  });
  window.addEventListener("appinstalled", () => {
    installedFlag = true;
    deferredPrompt = null;
    try { localStorage.setItem("lf_pwa_done", "1"); } catch {}
    emit();
  });
  try {
    if (localStorage.getItem("lf_pwa_done") === "1") installedFlag = true;
  } catch {}
}

/* ---------- always-mounted: registers SW + preloads the fast engine ---------- */
export function PwaRegister() {
  useEffect(() => {
    import("@/lib/fast-engine").then((m) => m.fastReady()).catch(() => {});
    if ("serviceWorker" in navigator) {
      const reg = () => navigator.serviceWorker.register(asset("/sw.js")).catch(() => {});
      if (document.readyState === "complete") reg();
      else window.addEventListener("load", reg, { once: true });
    }
  }, []);
  return null;
}

/* ---------- floating banner + home card (existing UI, now on the shared store) ---------- */
export function InstallPwa({ variant = "float" }: { variant?: "float" | "card" }) {
  const { installed } = usePwaState();
  const [showHelp, setShowHelp] = useState(false);
  const [dismissedNow, setDismissedNow] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const storedDismissed = useStoredValue("lf_pwa_dismiss") === "1";
  const dismissed = dismissedNow || storedDismissed;

  // The floating banner waits until the reader scrolls past the first screen,
  // so it never covers the hero or the first lesson card on a phone.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismiss = () => {
    // فقط از طریق state ببند؛ React خودش گره را از DOM برمی‌دارد.
    // remove() دستی باعث می‌شد React هنگام unmount خطای removeChild بدهد.
    setDismissedNow(true);
    writeStored("lf_pwa_dismiss", "1");
  };

  const install = async () => {
    const ok = await requestPwaInstall();
    if (!ok) setShowHelp(true);
  };

  if (installed || dismissed) return null;

  if (variant === "card") {
    return (
      <div className="rounded-[2rem] bg-gradient-to-l from-indigo-600 via-violet-600 to-fuchsia-600 text-white p-8 grid md:grid-cols-[1fr_auto] gap-5 items-center shadow-xl">
        <div>
          <div className="font-black text-xl">📲 نسخه PWA لینگو فمیلی را نصب کن!</div>
          <p className="mt-2 text-sm text-white/80 leading-7">بدون نیاز به کافه‌بازار و گوگل‌پلی — مستقیم روی گوشی نصب می‌شود، آفلاین هم کار می‌کند و مثل یک اپ واقعی باز می‌شود. فقط ۱ مگابایت! ⚡</p>
          <ul className="mt-2 text-[13px] text-white/75 leading-6">
            <li>✅ کار آفلاین (داستان‌ها و فلش‌کارت‌ها بدون اینترنت)</li>
            <li>✅ سرعت بیشتر و بدون آدرس‌بار مرورگر</li>
            <li>✅ رایگان و بدون ثبت‌نام</li>
          </ul>
        </div>
        <div className="flex flex-col gap-2 min-w-[200px]">
          <button onClick={install} className="px-7 py-3.5 rounded-2xl bg-white text-indigo-700 font-black shadow-lg">📲 نصب نسخه PWA</button>
          <button onClick={dismiss} className="text-xs text-white/60 font-bold">فعلاً نه</button>
        </div>
        {showHelp && <InstallHelp onClose={() => setShowHelp(false)} />}
      </div>
    );
  }

  if (!scrolled) return null;

  return (
    <>
      <div className="no-print max-[420px]:hidden sticky bottom-3 z-40 anim-pop mx-4 mb-3 max-w-[440px] sm:ml-6 sm:mr-auto sm:w-full sm:max-w-[360px] no-print">
        <div className="glass border border-indigo-100 shadow-2xl rounded-2xl p-3 flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-xl btn-magic grid place-items-center text-xl shrink-0">📲</span>
          <div className="flex-1 min-w-0">
            <div className="font-black text-[13px]">نصب نسخه PWA</div>
            <div className="text-[11px] text-slate-500">آفلاین + سریع‌تر ⚡</div>
          </div>
          <button onClick={install} className="h-11 px-3.5 rounded-xl btn-magic text-white text-xs font-black whitespace-nowrap shrink-0">نصب</button>
          <button onClick={dismiss} className="w-12 h-12 shrink-0 grid place-items-center rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-xl font-black shadow-sm active:scale-95 transition" aria-label="بستن اعلان نصب" title="بستن">✕</button>
        </div>
      </div>
      {showHelp && <InstallHelp onClose={() => setShowHelp(false)} />}
    </>
  );
}

/* ---------- footer button: visible install entry at the bottom of the app ---------- */
export function PwaInstallButton() {
  const { installed } = usePwaState();
  const [showHelp, setShowHelp] = useState(false);
  const [justDone, setJustDone] = useState(false);

  const onClick = async () => {
    const ok = await requestPwaInstall();
    if (ok) setJustDone(true);
    else setShowHelp(true);
  };

  if (installed || justDone) {
    return <span className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-black text-sm">✅ نصب شد! از صفحه اصلی بازش کن</span>;
  }

  return (
    <>
      <button
        onClick={onClick}
        className="group inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-sm shadow-[0_10px_30px_-8px_rgba(251,191,36,.6)] transition"
      >
        <span className="text-xl group-hover:scale-125 transition">📲</span>
        نصب نسخه PWA
      </button>
      <span className="block mt-2 text-[11px] text-slate-400 leading-5">با یک ضربه روی گوشی یا کامپیوتر نصب می‌شود — آفلاین هم کار می‌کند ⚡</span>
      {showHelp && <InstallHelp onClose={() => setShowHelp(false)} />}
    </>
  );
}

/* ---------- manual-install guide (Android / iPhone / computer) ---------- */
function detectOs(): "ios" | "android" | "pc" {
  try {
    const ua = navigator.userAgent || "";
    if (/iphone|ipad|ipod/i.test(ua)) return "ios";
    if (/android/i.test(ua)) return "android";
  } catch {}
  return "pc";
}

function InstallHelp({ onClose }: { onClose: () => void }) {
  const os = useClientValue(detectOs, "pc");
  const you = " — 👈 مال تو اینه";
  const hl = " ring-4 ring-indigo-400 shadow-lg";
  return (
    <div className="fixed inset-0 z-[60] bg-black/50 grid place-items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full anim-pop text-right" onClick={(e) => e.stopPropagation()}>
        <div className="font-black text-lg text-slate-900">📲 نصب لینگو فمیلی</div>
        <div className="mt-1 text-[11px] font-bold text-slate-400">مرورگرت پنجره نصب خودکار نداد — با همین ۳ قدم دستی نصب کن (۳۰ ثانیه):</div>
        <div className="mt-3 space-y-3 text-[13px] leading-7 text-slate-600">
          <div className={`bg-emerald-50 border border-emerald-200 rounded-2xl p-3${os === "android" ? hl : ""}`}>
            <b>🤖 اندروید (Chrome){os === "android" ? you : ":"}</b> منوی <b>⋮</b> بالای مرورگر → <b>Install app / نصب برنامه</b>
          </div>
          <div className={`bg-sky-50 border border-sky-200 rounded-2xl p-3${os === "ios" ? hl : ""}`}>
            <b>🍎 آیفون (Safari){os === "ios" ? you : ":"}</b> دکمه <b>Share (⎙)</b> پایین صفحه → <b>Add to Home Screen</b> → <b>Add</b>
          </div>
          <div className={`bg-violet-50 border border-violet-200 rounded-2xl p-3${os === "pc" ? hl : ""}`}>
            <b>💻 کامپیوتر (Chrome/Edge){os === "pc" ? you : ":"}</b> آیکون <b>نصب (🖥️⬇)</b> کنار آدرس‌بار → <b>Install</b>
          </div>
        </div>
        <button onClick={onClose} className="mt-4 w-full min-h-11 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">فهمیدم! ✅</button>
      </div>
    </div>
  );
}
