"use client";
import type { MouseEvent } from "react";
import { ACCENT_KEY, setAccent, speak, type Accent, type SpeakOptions } from "@/lib/client";
import { useStoredValue } from "@/lib/browser";

/** Current default accent, kept in sync across the whole app via browser store events. */
export function useAccent(): Accent {
  const v = useStoredValue(ACCENT_KEY);
  return v === "en-GB" ? "en-GB" : "en-US";
}

/** Global header switch for automatic pronunciation (games, tutor, listening, stories). */
export function AccentToggle({ showLabel = false }: { showLabel?: boolean }) {
  const accent = useAccent();
  const set = (a: Accent) => {
    if (a === accent) return;
    setAccent(a);
    speak("Hello", a);
  };
  return (
    <div className="flex items-center rounded-2xl bg-white border border-indigo-100 shadow p-1 gap-0.5" role="group" aria-label="لحجه تلفظ">
      {(["en-US", "en-GB"] as Accent[]).map((a) => {
        const active = accent === a;
        const flag = a === "en-US" ? "🇺🇸" : "🇬🇧";
        const name = a === "en-US" ? "آمریکایی" : "بریتانیایی";
        return (
          <button
            key={a}
            type="button"
            onClick={() => set(a)}
            aria-pressed={active}
            title={`لحجه ${name} (${a})`}
            className={`px-2 py-1 rounded-xl text-xs font-black transition ${active ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:bg-indigo-50"}`}
          >
            {flag}{showLabel ? ` ${name}` : ""}
          </button>
        );
      })}
    </div>
  );
}

export type SpeakVariant = "chips" | "icon" | "labeled" | "ghost" | "plain";

const VARIANTS: Record<SpeakVariant, { wrap: string; us: string; gb: string; usLabel: string; gbLabel: string }> = {
  chips: {
    wrap: "inline-flex items-center gap-1",
    us: "px-2.5 py-1 rounded-xl bg-blue-50 hover:bg-blue-100 text-xs font-black",
    gb: "px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-black",
    usLabel: "🇺🇸", gbLabel: "🇬🇧",
  },
  icon: {
    wrap: "inline-flex items-center gap-1 shrink-0",
    us: "w-8 h-8 rounded-xl bg-blue-50 hover:bg-blue-100 text-sm grid place-items-center",
    gb: "w-8 h-8 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-sm grid place-items-center",
    usLabel: "🇺🇸", gbLabel: "🇬🇧",
  },
  labeled: {
    wrap: "inline-flex items-center gap-1.5 flex-wrap",
    us: "px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-xs font-black",
    gb: "px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-black",
    usLabel: "🇺🇸 تلفظ آمریکایی", gbLabel: "🇬🇧 تلفظ بریتانیایی",
  },
  ghost: {
    wrap: "inline-flex items-center gap-1",
    us: "px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-black",
    gb: "px-3 py-1.5 rounded-xl bg-black/20 hover:bg-black/30 text-white text-xs font-black",
    usLabel: "🇺🇸", gbLabel: "🇬🇧",
  },
  plain: {
    wrap: "inline-flex items-center gap-1",
    us: "px-1 py-0.5 rounded-lg hover:bg-blue-50 text-xs font-bold",
    gb: "px-1 py-0.5 rounded-lg hover:bg-emerald-50 text-xs font-bold",
    usLabel: "🔊🇺🇸", gbLabel: "🔊🇬🇧",
  },
};

export type SpeakButtonsProps = SpeakOptions & {
  text: string;
  variant?: SpeakVariant;
  className?: string;
  btnClass?: string;
  usLabel?: string;
  gbLabel?: string;
  stopPropagation?: boolean;
  disabled?: boolean;
  title?: string;
  onPlay?: (accent: Accent) => void;
};

/** Two accent buttons (American 🇺🇸 / British 🇬🇧) for any pronunciation spot. */
export function SpeakButtons({
  text,
  variant = "chips",
  className = "",
  btnClass = "",
  usLabel,
  gbLabel,
  stopPropagation = false,
  disabled = false,
  title,
  rate,
  pitch,
  onPlay,
}: SpeakButtonsProps) {
  const v = VARIANTS[variant];
  const stop = (e: MouseEvent) => { if (stopPropagation) e.stopPropagation(); };
  const opts = { rate, pitch };
  const play = (e: MouseEvent, accent: Accent) => {
    stop(e);
    speak(text, accent, opts);
    onPlay?.(accent);
  };
  return (
    <span className={`${v.wrap} ${className}`} onClick={stop}>
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => play(e, "en-US")}
        title={title || "تلفظ آمریکایی (en-US)"}
        aria-label={`تلفظ آمریکایی: ${text}`}
        className={`${v.us} ${btnClass} disabled:opacity-40 transition`}
      >{usLabel ?? v.usLabel}</button>
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => play(e, "en-GB")}
        title={title || "تلفظ بریتانیایی (en-GB)"}
        aria-label={`تلفظ بریتانیایی: ${text}`}
        className={`${v.gb} ${btnClass} disabled:opacity-40 transition`}
      >{gbLabel ?? v.gbLabel}</button>
    </span>
  );
}

/** Alias for readability at call sites. */
export const Speak = SpeakButtons;
