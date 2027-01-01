"use client";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; tone: string };

export type NavGroup = { title: string; items: Item[] };

const MemoItem = memo(function MemoItem({ item, onClose }: { item: Item; onClose: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className={`min-h-11 flex items-center px-3 py-2.5 rounded-xl text-[13px] font-bold leading-5 ${item.tone} hover:brightness-95 active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400`}
      style={{ contentVisibility: "auto", containIntrinsicSize: "0 44px" }}
    >
      {item.label}
    </Link>
  );
});

export default function MobileNav({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);
  const [q, setQ] = useState("");
  const [openGroups, setOpenGroups] = useState<Set<string>>(
    () => new Set(groups.length ? [groups[0].title] : []),
  );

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

  const toggleGroup = useCallback((title: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  }, []);

  const query = q.trim();
  const filtered = useMemo(() => {
    if (!query) return null;
    const out: Item[] = [];
    for (const g of groups) for (const it of g.items) if (it.label.includes(query)) out.push(it);
    return out;
  }, [groups, query]);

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
            <div className="p-3 space-y-2" style={{ contentVisibility: "auto", containIntrinsicSize: "0 400px" }}>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="جست‌وجو در ابزارها…"
                className="w-full min-h-10 px-3 py-2 rounded-xl border border-indigo-100 text-[13px] font-bold focus:outline-none focus:ring-2 focus:ring-indigo-300"
                aria-label="جست‌وجو در ابزارها"
              />
              {filtered ? (
                filtered.length ? (
                  <nav aria-label="نتایج جست‌وجو" aria-live="polite" className="grid grid-cols-2 gap-1.5">
                    {filtered.map((it) => (
                      <MemoItem key={it.href} item={it} onClose={close} />
                    ))}
                  </nav>
                ) : (
                  <p className="text-center text-[13px] text-slate-400 py-6">نتیجه‌ای یافت نشد.</p>
                )
              ) : (
                groups.map((g) => {
                  const isOpen = openGroups.has(g.title);
                  return (
                    <section key={g.title} className="rounded-2xl border border-indigo-50 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleGroup(g.title)}
                        aria-expanded={isOpen}
                        aria-controls={`mobile-nav-group-${g.title}`}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-[13px] font-black text-indigo-700 bg-indigo-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <span>{g.title}</span>
                        <span className="text-[11px] text-slate-400"><span aria-hidden="true">{isOpen ? "▾" : "▸"}</span> {g.items.length}</span>
                      </button>
                      {isOpen && (
                        <nav id={`mobile-nav-group-${g.title}`} aria-label={g.title} className="grid grid-cols-2 gap-1.5 p-2">
                          {g.items.map((it) => (
                            <MemoItem key={it.href} item={it} onClose={close} />
                          ))}
                        </nav>
                      )}
                    </section>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}