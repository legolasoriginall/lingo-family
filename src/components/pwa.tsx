"use client";
import { useEffect, useState } from "react";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      const reg = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
      if (document.readyState === "complete") reg();
      else window.addEventListener("load", reg, { once: true });
    }
  }, []);
  return null;
}

export function InstallPwa({ variant = "float" }: { variant?: "float" | "card" }) {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("lf_pwa_dismiss") === "1") setDismissed(true);
      if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);
    } catch {}
    const ua = navigator.userAgent;
    setIsIos(/iphone|ipad|ipod/i.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream);
    const onBIP = (e: Event) => { e.preventDefault(); setDeferred(e as BIPEvent); };
    const onInstalled = () => { setInstalled(true); setDeferred(null); };
    window.addEventListener("beforeinstallprompt", onBIP);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onBIP); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem("lf_pwa_dismiss", "1"); } catch {}
  };

  const install = async () => {
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") setDeferred(null);
      return;
    }
    if (isIos) { setShowIosHelp(true); return; }
    setShowIosHelp(true);
  };

  if (installed || dismissed) return null;
  if (!deferred && !isIos) return null;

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
        {showIosHelp && <IosHelp onClose={() => setShowIosHelp(false)} />}
      </div>
    );
  }

  return (
    <>
      <div className="no-print fixed bottom-5 left-5 z-50 anim-pop">
        <div className="glass border border-indigo-100 shadow-2xl rounded-2xl p-3 flex items-center gap-3 max-w-[290px]">
          <span className="w-11 h-11 rounded-xl btn-magic grid place-items-center text-2xl shrink-0">📲</span>
          <div className="flex-1">
            <div className="font-black text-[13px]">نصب نسخه PWA</div>
            <div className="text-[11px] text-slate-500">آفلاین + سریع‌تر ⚡</div>
          </div>
          <button onClick={install} className="px-3.5 py-2 rounded-xl btn-magic text-white text-xs font-black whitespace-nowrap">نصب</button>
          <button onClick={dismiss} className="text-slate-400 text-sm px-1" aria-label="بستن">✕</button>
        </div>
      </div>
      {showIosHelp && <IosHelp onClose={() => setShowIosHelp(false)} />}
    </>
  );
}

function IosHelp({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] bg-black/50 grid place-items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full anim-pop" onClick={(e) => e.stopPropagation()}>
        <div className="font-black text-lg">📲 نصب روی آیفون / اندروید</div>
        <ol className="mt-3 text-[13px] leading-8 text-slate-600 list-decimal pr-5">
          <li>در <b>Safari یا Chrome</b> دکمه <b>Share (⎙ اشتراک‌گذاری)</b> را بزن</li>
          <li>گزینه <b>Add to Home Screen (افزودن به صفحه اصلی)</b> را انتخاب کن</li>
          <li>دکمه <b>Add</b> را بزن — تمام! 🎉</li>
        </ol>
        <div className="mt-2 text-[12px] bg-indigo-50 rounded-2xl p-3 leading-6">در اندروید با Chrome معمولاً دکمه <b>«نصب»</b> خودکار بالای همین صفحه ظاهر می‌شود.</div>
        <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm">فهمیدم! ✅</button>
      </div>
    </div>
  );
}
