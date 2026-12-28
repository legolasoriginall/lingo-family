"use client";
import type { MouseEvent, ReactNode } from "react";
import { ACCENT_KEY, setAccent, speak, type Accent, type SpeakOptions } from "@/lib/client";
import { useStoredValue } from "@/lib/browser";

/** Current default accent, kept in sync across the whole app via browser store events. */
export function useAccent(): Accent {
  const v = useStoredValue(ACCENT_KEY);
  return v === "en-GB" ? "en-GB" : "en-US";
}

/** Crisp vector flags — independent of the user's emoji font, so 🇺🇸/🇬🇧 never turn into tofu or "US" letters. */
export function AccentFlag({ accent, className = "" }: { accent: Accent; className?: string }) {
  if (accent === "en-US") {
    return (
      <svg viewBox="0 0 24 16" className={`w-[18px] h-3 rounded-[3px] ring-1 ring-black/10 shrink-0 ${className}`} aria-hidden="true">
        <rect width="24" height="16" fill="#ffffff" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} y={i * (16 / 6.5)} width="24" height={16 / 13} fill="#b22234" />
        ))}
        <rect width="10.5" height={16 * (7 / 13)} fill="#3c3b6e" />
        {[2.2, 5.2, 8.2, 3.7, 6.7].map((x, i) => (
          <circle key={i} cx={x} cy={i < 3 ? 2.2 : 5.1} r="0.55" fill="#ffffff" />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className={`w-[18px] h-3 rounded-[3px] ring-1 ring-black/10 shrink-0 ${className}`} aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3.4" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.8" />
      <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="5" />
      <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="3" />
    </svg>
  );
}

function SpeakerIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`w-3.5 h-3.5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7.5h3l4-3v11l-4-3H3z" />
      <path d="M13.5 7a4.5 4.5 0 010 6M15.8 4.8a7.5 7.5 0 010 10.4" />
    </svg>
  );
}

const ACCENT_NAME: Record<Accent, string> = { "en-US": "آمریکایی", "en-GB": "بریتانیایی" };
const ACCENT_CODE: Record<Accent, string> = { "en-US": "US", "en-GB": "UK" };
const FLAG_EMOJI = /[\u{1F1FA}\u{1F1F8}\u{1F1EC}\u{1F1E7}\u{200D}\u{FE0F}]/gu;

/** Removes paired flag emoji from legacy call-site labels; the vector flag is rendered instead. */
function cleanLabel(raw: string | undefined, accent: Accent, iconOnly: boolean): ReactNode {
  if (iconOnly) return <AccentFlag accent={accent} />;
  const text = (raw ?? "").replace(FLAG_EMOJI, "").trim();
  if (!raw) return <><SpeakerIcon /><span>{ACCENT_CODE[accent]}</span></>;
  return <><AccentFlag accent={accent} /><span>{text || ACCENT_CODE[accent]}</span></>;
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
    <div className="flex items-center h-11 rounded-2xl bg-indigo-50/80 border border-indigo-100 p-1 gap-0.5 shrink-0 whitespace-nowrap" role="group" aria-label="لحجه تلفظ">
      {(["en-US", "en-GB"] as Accent[]).map((a) => {
        const active = accent === a;
        return (
          <button
            key={a}
            type="button"
            onClick={() => set(a)}
            aria-pressed={active}
            title={`لحجه ${ACCENT_NAME[a]} (${a})`}
            className={`inline-flex items-center gap-1 h-full min-w-11 justify-center px-2 rounded-xl text-xs font-black transition whitespace-nowrap shrink-0 ${active ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-white"}`}
          >
            <AccentFlag accent={a} />
            <span className={showLabel ? "" : "hidden sm:inline"}>{showLabel ? ACCENT_NAME[a] : ACCENT_CODE[a]}</span>
          </button>
        );
      })}
    </div>
  );
}

export type SpeakVariant = "chips" | "icon" | "labeled" | "ghost" | "plain";

const VARIANTS: Record<SpeakVariant, { wrap: string; us: string; gb: string; usLabel?: string; gbLabel?: string }> = {
  chips: {
    wrap: "inline-flex items-center gap-1 flex-wrap align-middle",
    us: "inline-flex items-center gap-1 whitespace-nowrap shrink-0 min-h-11 px-2.5 py-1 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-black",
    gb: "inline-flex items-center gap-1 whitespace-nowrap shrink-0 min-h-11 px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-black",
  },
  icon: {
    wrap: "inline-flex items-center gap-1 shrink-0 align-middle",
    us: "inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 w-9 h-9 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-black",
    gb: "inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 w-9 h-9 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-black",
  },
  labeled: {
    wrap: "inline-flex items-center gap-1.5 flex-wrap align-middle",
    us: "inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-black",
    gb: "inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-black",
    usLabel: "آمریکایی", gbLabel: "بریتانیایی",
  },
  ghost: {
    wrap: "inline-flex items-center gap-1 align-middle",
    us: "inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-black",
    gb: "inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-xl bg-black/20 hover:bg-black/30 text-white text-xs font-black",
  },
  plain: {
    wrap: "inline-flex items-center gap-1 flex-wrap align-middle",
    us: "inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-1.5 py-0.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-black",
    gb: "inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-1.5 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-black",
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

/** Two accent buttons (American US / British UK) for any pronunciation spot. */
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
      {(["en-US", "en-GB"] as Accent[]).map((accent) => (
        <button
          key={accent}
          type="button"
          disabled={disabled}
          onClick={(e) => play(e, accent)}
          title={`${title ? title + " • " : ""}تلفظ ${ACCENT_NAME[accent]} (${accent})`}
          aria-label={`${title ? title + " • " : ""}تلفظ ${ACCENT_NAME[accent]}: ${text}`}
          className={`${accent === "en-US" ? v.us : v.gb} ${btnClass} disabled:opacity-40 transition`}
        >
          {cleanLabel(accent === "en-US" ? usLabel ?? v.usLabel : gbLabel ?? v.gbLabel, accent, variant === "icon")}
        </button>
      ))}
    </span>
  );
}

/** Alias for readability at call sites. */
export const Speak = SpeakButtons;
