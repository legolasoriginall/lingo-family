"use client";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; tone: string };

const MemoItem = memo(function MemoItem({ item, onClose }: { item: Item; onClose: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className={`min-h-11 flex items-center px-3 py-2.5 rounded-xl text-[13px] font-bold leading-5 ${item.tone} hover:brightness-95 active:scale-[.98]`}
      style={{ contentVisibility: "auto", containIntrinsicSize: "0 44px" }}
    >
      {item.label}
    </Link>
  );
});

/** Mobile navigation: a toggle button + a real dropdown panel.
 *  Replaces the old horizontally-scrolling strip, whose partially visible links
 *  were untappable and whose taps scrolled the page instead of navigating. */
export default function MobileNav({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);

  // Close on route change (links also close it directly).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on outside click, Escape, or route change.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Prevent the page behind the panel from scrolling while it is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="md:hidden border-t border-indigo-50">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "بستن منو" : "باز کردن منو"}
        className="w-full flex items-center justify-between gap-2 min-h-11 px-4 py-2.5 text-[13px] font-black text-indigo-700"
      >
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="text-base leading-none">
            {open ? "✕" : "☰"}
          </span>
          <span>منوی ابزارها</span>
        </span>
        <span className="text-[11px] font-bold text-slate-400 normal-case">
          {open ? "بستن" : "باز کردن"}
        </span>
      </button>

      {open && (
        <div className="relative">
          <div
            id="mobile-nav-panel"
            className="absolute inset-x-0 top-0 z-10 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain scrollbar-cute border-t border-indigo-50 bg-white shadow-xl"
          >
            <nav aria-label="فهرست ابزارها" className="grid grid-cols-2 gap-1.5 p-3" style={{ contentVisibility: "auto", containIntrinsicSize: "0 400px" }}>
              {items.map((it) => (
                <MemoItem key={it.href} item={it} onClose={close} />
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
