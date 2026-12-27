"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Item = { href: string; label: string };

/** Desktop "بیشتر" dropdown.
 *  Opens on hover (mouse) and on click/tap, and closes on Escape or outside click.
 *  The panel is anchored with `inset-inline-end` so it never leaves the viewport
 *  in an RTL layout. */
export default function MoreMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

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
    <div ref={wrapRef} className="relative group">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700"
      >
        ✨ بیشتر <span aria-hidden="true">▾</span>
      </button>
      <div
        className={`absolute top-full pt-2 z-50 transition-opacity duration-150 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        } group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible`}
        style={{ insetInlineEnd: 0 }}
      >
        <div className="bg-white border border-indigo-100 rounded-2xl shadow-2xl p-2 w-[min(27rem,calc(100vw-2rem))] text-right grid grid-cols-2 gap-0.5 max-h-[70vh] overflow-y-auto overscroll-contain scrollbar-cute">
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="block px-3 py-2 rounded-xl text-sm hover:bg-indigo-50 hover:text-indigo-700"
            >
              {it.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
