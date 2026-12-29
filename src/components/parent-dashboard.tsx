"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useStoredValue } from "@/lib/browser";
import { faNum } from "@/lib/fa-num";
import {
  KIDS_BADGES_KEY,
  KIDS_STATS_KEY,
  KIDS_WEAK_MIN_ATTEMPTS,
  kidsStatsSummary,
  parseKidsBadges,
  parseKidsStats,
  summarizeKidsTopics,
  weakKidsTopics,
} from "@/lib/kids-progress";

type ProfileLite = { name?: string; emoji?: string; xp?: number; streak?: number };
type DoneMap = Record<string, { score?: number; total?: number }>;
type DailyMap = Record<string, number>;

function parseObject<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    return value && typeof value === "object" && !Array.isArray(value) ? (value as T) : null;
  } catch {
    return null;
  }
}

function doneAverage(done: DoneMap): number | null {
  let score = 0;
  let total = 0;
  for (const item of Object.values(done)) {
    const s = Number(item?.score);
    const t = Number(item?.total);
    if (Number.isFinite(s) && Number.isFinite(t) && t > 0) {
      score += Math.max(0, Math.min(s, t));
      total += t;
    }
  }
  return total > 0 ? Math.round((score / total) * 100) : null;
}

function activeDaysLastWeek(daily: DailyMap): number {
  const now = Date.now();
  let active = 0;
  for (let i = 0; i < 7; i++) {
    const key = new Date(now - i * 86400000).toISOString().slice(0, 10);
    if (Number(daily[key] || 0) > 0) active += 1;
  }
  return active;
}

export function ParentDashboard() {
  const profileRaw = useStoredValue("lf_profile");
  const doneRaw = useStoredValue("lf_done");
  const dailyRaw = useStoredValue("lf_daily");
  const badgesRaw = useStoredValue(KIDS_BADGES_KEY);
  const statsRaw = useStoredValue(KIDS_STATS_KEY);

  const profile = useMemo(() => parseObject<ProfileLite>(profileRaw), [profileRaw]);
  const done = useMemo(() => parseObject<DoneMap>(doneRaw) ?? {}, [doneRaw]);
  const daily = useMemo(() => parseObject<DailyMap>(dailyRaw) ?? {}, [dailyRaw]);
  const stats = useMemo(() => parseKidsStats(statsRaw), [statsRaw]);
  const badges = parseKidsBadges(badgesRaw);
  const summary = useMemo(() => kidsStatsSummary(stats), [stats]);
  const topics = useMemo(() => summarizeKidsTopics(stats), [stats]);
  const weak = useMemo(() => weakKidsTopics(stats), [stats]);

  const doneCount = Object.keys(done).length;
  const average = doneAverage(done);
  const activeDays = activeDaysLastWeek(daily);
  const practicedTopics = topics.filter((t) => t.total > 0).length;
  const childName = profile?.name?.trim() || "کودک شما";
  const childEmoji = profile?.emoji || "🧒";
  const xp = Number.isFinite(profile?.xp) ? Number(profile?.xp) : 0;
  const streak = Number.isFinite(profile?.streak) ? Number(profile?.streak) : 0;

  return (
    <section id="kids-dashboard" className="mt-8 scroll-mt-24">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-black text-xl">📊 داشبورد تمرین کودک</h2>
          <p className="text-xs text-slate-500 font-bold mt-1">داده‌ها از پیشرفت ذخیره‌شده روی همین دستگاه خوانده می‌شوند.</p>
        </div>
        <Link href="/kids" className="px-4 py-2 rounded-2xl bg-indigo-100 text-indigo-700 text-xs font-black">👶 رفتن به پایهٔ کودکان</Link>
      </div>

      <div className="mt-3 rounded-3xl btn-magic text-white p-5 flex flex-wrap items-center gap-4 shadow">
        <div className="text-5xl">{childEmoji}</div>
        <div className="flex-1 min-w-[12rem]">
          <div className="text-[11px] font-bold text-white/75">پروفایل کودک</div>
          <div className="font-black text-xl">{childName}</div>
          <div className="text-[11px] font-bold text-white/80 mt-1">همهٔ اعداد پایین با تمرین‌های کودک به‌روز می‌شوند.</div>
        </div>
        <div className="flex gap-2 flex-wrap text-[11px] font-black">
          <span className="bg-white/20 rounded-full px-3 py-1.5">⭐ {faNum(xp)} XP</span>
          <span className="bg-white/20 rounded-full px-3 py-1.5">🔥 استریک {faNum(streak)} روز</span>
          <span className="bg-white/20 rounded-full px-3 py-1.5">📅 {faNum(activeDays)} از ۷ روز اخیر</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-3xl bg-white border shadow p-4">
          <div className="text-[11px] font-black text-slate-500">🏅 نشان‌های کودکان</div>
          <div className="font-black text-3xl text-amber-600 mt-1">{faNum(badges)}</div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">از بازی‌ها و آزمون‌های پایهٔ کودکان</div>
        </div>
        <div className="rounded-3xl bg-white border shadow p-4">
          <div className="text-[11px] font-black text-slate-500">🎯 دقت تمرین‌های کودک</div>
          <div className="font-black text-3xl text-indigo-600 mt-1">{summary.accuracy === null ? "—" : `${faNum(summary.accuracy)}٪`}</div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">{faNum(summary.correct)} درست • {faNum(summary.wrong)} نادرست از {faNum(summary.answered)} پاسخ</div>
        </div>
        <div className="rounded-3xl bg-white border shadow p-4">
          <div className="text-[11px] font-black text-slate-500">🎮 بازی و آزمون کامل‌شده</div>
          <div className="font-black text-3xl text-emerald-600 mt-1">{faNum(summary.rounds)}</div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">{faNum(summary.quizRounds)} آزمون رنگ‌ها • {faNum(summary.matchRounds)} بازی تطبیق</div>
        </div>
        <div className="rounded-3xl bg-white border shadow p-4">
          <div className="text-[11px] font-black text-slate-500">📚 درس‌های کامل‌شده</div>
          <div className="font-black text-3xl text-fuchsia-600 mt-1">{faNum(doneCount)}</div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">{average === null ? "هنوز درسی کامل نشده" : `میانگین نمرهٔ درس‌ها: ${faNum(average)}٪`}</div>
        </div>
        <div className="rounded-3xl bg-white border shadow p-4">
          <div className="text-[11px] font-black text-slate-500">⏱️ زمان تمرین کودک</div>
          <div className="font-black text-3xl text-sky-600 mt-1">{faNum(Math.round(summary.seconds / 60))}</div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">دقیقه تمرین (آزمون و بازی تطبیق)</div>
        </div>
      </div>

      <div className="mt-4 grid lg:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-white border shadow p-5">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="font-black">🔍 موضوع‌های نیازمند تمرین بیشتر</h3>
            <span className="text-[10px] font-bold text-slate-400">حداقل {faNum(KIDS_WEAK_MIN_ATTEMPTS)} تمرین در هر موضوع</span>
          </div>
          {weak.length > 0 ? (
            <div className="mt-3 space-y-2">
              {weak.map((t) => (
                <div key={t.id} className="rounded-2xl border-2 border-rose-100 bg-rose-50 p-3 flex items-center gap-3">
                  <span className="text-2xl shrink-0">{t.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-sm">{t.label}</div>
                    <div className="text-[11px] font-bold text-rose-700 mt-0.5">دقت {faNum(t.accuracy ?? 0)}٪ • {faNum(t.correct)} درست، {faNum(t.wrong)} نادرست</div>
                    <div className="mt-1.5 h-2 bg-white rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-rose-400" style={{ width: `${t.accuracy ?? 0}%` }} />
                    </div>
                  </div>
                  <Link href={t.href} className="shrink-0 text-[11px] font-black bg-white border border-rose-200 rounded-xl px-3 py-2">تمرین</Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-2xl bg-slate-50 border p-4 text-[13px] font-bold text-slate-600 leading-6">
              {practicedTopics === 0
                ? "هنوز تمرینی برای کودک ثبت نشده است. با آزمون رنگ‌ها یا بازی تطبیق در پایهٔ کودکان شروع کنید."
                : "هنوز موضوعی با دست‌کم ۳ تمرین و دقت کمتر از ۸۰٪ ثبت نشده است. همین‌طور ادامه دهید! 🌟"}
            </div>
          )}
          <p className="text-[11px] text-slate-400 font-bold mt-3 leading-5">نقاط ضعف از آزمون رنگ‌ها و بازی تطبیق (رنگ‌ها، شکل‌ها، اعداد و خانواده) محاسبه می‌شوند.</p>
        </div>

        <div className="rounded-3xl bg-white border shadow p-5">
          <h3 className="font-black">📚 وضعیت همهٔ موضوع‌ها</h3>
          <div className="mt-3 space-y-3">
            {topics.map((t) => {
              const tone = t.accuracy === null ? "bg-slate-200" : t.accuracy < 80 ? "bg-rose-400" : t.accuracy < 95 ? "bg-amber-400" : "bg-emerald-500";
              const stars = "⭐".repeat(t.stars) + "☆".repeat(Math.max(0, 3 - t.stars));
              return (
                <div key={t.id}>
                  <div className="flex items-center justify-between gap-2 text-xs font-black">
                    <span>{t.emoji} {t.shortLabel} <span className="text-amber-500">{stars}</span></span>
                    <span className={t.accuracy === null ? "text-slate-400" : t.accuracy < 80 ? "text-rose-600" : "text-emerald-600"}>
                      {t.accuracy === null ? "بدون تمرین" : `${faNum(t.accuracy)}٪`}
                    </span>
                  </div>
                  <div className="mt-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${tone}`} style={{ width: `${t.accuracy ?? 0}%` }} />
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 mt-1">
                    {t.total === 0
                      ? "هنوز تمرینی ثبت نشده"
                      : `${faNum(t.correct)} درست • ${faNum(t.wrong)} نادرست • ${faNum(t.rounds)} دور کامل${t.seconds > 0 ? ` • ${faNum(Math.round(t.seconds / 60))} دقیقه` : ""}`}
                    {t.kind === "quiz" && stats.quiz.bestTotal > 0 ? ` • بهترین نمره: ${faNum(stats.quiz.best)} از ${faNum(stats.quiz.bestTotal)}` : ""}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
