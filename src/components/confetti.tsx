"use client";

import { useEffect, useRef, useState } from "react";

const COLORS = ["#f59e0b", "#ef4444", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4", "#facc15"];

type Piece = { left: number; delay: number; color: string; size: number; round: boolean };

/** جشن کانفتی — یک‌بار اجرا می‌شود و بعد از ۳ ثانیه ناپدید می‌شود. */
export function Confetti({ show, onDone }: { show: boolean; onDone?: () => void }) {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });
  useEffect(() => {
    if (!show) return;
    const ps: Piece[] = Array.from({ length: 70 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 6 + Math.random() * 8,
      round: Math.random() > 0.5,
    }));
    // قطعه‌ها فقط در مرورگر و یک‌بار هنگام نمایش تولید می‌شوند (تصادفی)؛ نمی‌توان به رندر منتقل کرد.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPieces(ps);
    const t = setTimeout(() => { setPieces([]); doneRef.current?.(); }, 3200);
    return () => clearTimeout(t);
  }, [show]);
  if (!pieces.length) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece absolute top-[-20px]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.round ? 1 : 0.5),
            background: p.color,
            borderRadius: p.round ? "50%" : "2px",
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}