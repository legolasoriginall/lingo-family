"use client";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

export type MoreGroup = { title: string; items: Item[] };

const MemoItem = memo(function MemoItem({ item, onClose }: { item: Item; onClose: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className="block px-3 py-2 rounded-xl text-sm hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      style={{ contentVisibility: "auto", containIntrinsicSize: "0 36px" }}
    >
      {item.label}
    </Link>
  );
});

export default function MoreMenu({ groups }: { groups: MoreGroup[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const btnRef = useRef<HTMLButtonElement>(null);
  const hoverRef = useRef(false);
  const pathname = usePathname();
  const [q, setQ] = useState("");
  const [openGroups, setOpenGroups] = useState<Set<string>>(
    () => new Set(groups.length ? [groups[0].title] : []),
  );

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
          <div className="bg-white border border-indigo-100 rounded-2xl shadow-2xl p-2 w-[min(27rem,calc(100vw-2rem))] text-right max-h-[70vh] overflow-y-auto overscroll-contain scrollbar-cute" style={{ contentVisibility: "auto", containIntrinsicSize: "0 200px" }}>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جست‌وجو در ابزارها…"
              className="w-full mb-2 px-3 py-2 rounded-xl border border-indigo-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              aria-label="جست‌وجو در ابزارها"
            />
            {filtered ? (
              filtered.length ? (
                <div className="grid grid-cols-2 gap-0.5" aria-live="polite">
                  {filtered.map((it) => (
                    <MemoItem key={it.href} item={it} onClose={close} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-slate-400 py-6">نتیجه‌ای یافت نشد.</p>
              )
            ) : (
              <div className="space-y-1">
                {groups.map((g) => {
                  const isOpen = openGroups.has(g.title);
                  return (
                    <section key={g.title} className="rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleGroup(g.title)}
                        aria-expanded={isOpen}
                        aria-controls={`more-menu-group-${g.title}`}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm font-black text-indigo-700 bg-indigo-50/60 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <span>{g.title}</span>
                        <span className="text-[11px] text-slate-400"><span aria-hidden="true">{isOpen ? "▾" : "▸"}</span> {g.items.length}</span>
                      </button>
                      {isOpen && (
                        <div id={`more-menu-group-${g.title}`} className="grid grid-cols-2 gap-0.5 p-1">
                          {g.items.map((it) => (
                            <MemoItem key={it.href} item={it} onClose={close} />
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}