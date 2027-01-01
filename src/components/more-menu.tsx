"use client";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

const MemoItem = memo(function MemoItem({ item, onClose }: { item: Item; onClose: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className="block px-3 py-2 rounded-xl text-sm hover:bg-indigo-50 hover:text-indigo-700"
      style={{ contentVisibility: "auto", containIntrinsicSize: "0 36px" }}
    >
      {item.label}
    </Link>
  );
});

/** Desktop "بیشتر" dropdown.
 *  Opens on hover (mouse) and on click/tap, and closes on Escape, outside click,
 *  link click or route change. The panel is anchored with `inset-inline-end` so
 *  it never leaves the viewport in an RTL layout.
 *  Visibility is driven only by state: the old CSS `group-hover` rule kept the
 *  panel visible after the user closed it or navigated, covering the page below. */
export default function MoreMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const btnRef = useRef<HTMLButtonElement>(null);
  const hoverRef = useRef(false);
  const pathname = usePathname();

  // Close when the route changes (e.g. browser back/forward).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          hoverRef.current = true;
          setOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          hoverRef.current = false;
          setOpen(false);
        }
      }}
    >
      <button
        ref={btnRef}
        type="button"
        onClick={() => {
          // با ماوس، باز شدن با hover انجام شده؛ کلیک نباید همان لحظه ببندد.
          if (hoverRef.current) { setOpen(true); return; }
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700"
      >
        ✨ بیشتر <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div
          className="absolute top-full pt-2 z-50"
          style={{ insetInlineEnd: 0 }}
        >
          <div className="bg-white border border-indigo-100 rounded-2xl shadow-2xl p-2 w-[min(27rem,calc(100vw-2rem))] text-right grid grid-cols-2 gap-0.5 max-h-[70vh] overflow-y-auto overscroll-contain scrollbar-cute" style={{ contentVisibility: "auto", containIntrinsicSize: "0 200px" }}>
            {items.map((it) => (
              <MemoItem key={it.href} item={it} onClose={close} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
