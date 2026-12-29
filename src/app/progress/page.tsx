"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { getProfile, getDone } from "@/lib/client";
import { weeklySeries, dailySeed } from "@/lib/advanced";
import { PAGES_EXPORT } from "@/lib/asset";
import { faNum } from "@/lib/fa-num";
import { ResponsiveImg } from "@/components/responsive-img";

const EMOJIS = ["🦊", "🐼", "🦁", "🐻", "🦄", "🐯", "🐬", "🦋", "🐸", "🐰", "🐨", "🦉"];

export default function Progress() {
  const [profile, setProfile] = useState<{ name: string; emoji: string; xp: number; streak: number }>(() => getProfile());
  const [done, setDone] = useState<Record<string, { score: number; total: number }>>(() => getDone());
  const [name, setName] = useState("");
  const [week, setWeek] = useState<{ label: string; xp: number }[]>(() => weeklySeries());
  const [reminder, setReminder] = useState<boolean>(() => { try { return localStorage.getItem("lf_reminder") === "1"; } catch { return false; } });
  const [cert, setCert] = useState<string | null>(null);
  const [medals, setMedals] = useState<{ key: string; emoji: string; title: string; desc: string; earned: boolean }[] | null>(null);
  const [placed, setPlaced] = useState<{ cefr: string; score: number; total: number } | null>(null);
  const [feed, setFeed] = useState<{ activity: string; xp: number; createdAt: string }[]>([]);
  const [cloudXp, setCloudXp] = useState<number | null>(null);
  const [cloudLessons, setCloudLessons] = useState<number | null>(null);

  const ACT_LABEL: Record<string, string> = { study: "📚 مطالعه", quiz: "📝 آزمون", lesson: "📖 درس", game: "🎮 بازی", daily: "📅 چالش", tutor: "🦉 معلم", placement: "🎯 تعیین سطح", flashcards: "🃏 فلش‌کارت" };

  useEffect(() => {
    // Server medals (synced across devices when DB is configured); falls back to local badges offline.
    if (!PAGES_EXPORT) fetch("/api/achievements").then((r) => r.json()).then((d) => {
      if (d && Array.isArray(d.medals) && d.medals.length > 0) setMedals(d.medals);
      if (d && d.placed) setPlaced(d.placed);
      if (d && d.profile && typeof d.profile.lessons === "number") setCloudLessons(d.profile.lessons);
    }).catch(() => {});
    // Recent server activity + cloud XP (hidden offline).
    if (!PAGES_EXPORT) fetch("/api/activity").then((r) => r.json()).then((d) => {
      if (d && Array.isArray(d.logs)) setFeed(d.logs.slice(0, 10).map((l: { activity: string; xp: number; createdAt: string }) => ({ activity: l.activity, xp: l.xp, createdAt: l.createdAt })));
      if (d && typeof d.totalXp === "number") setCloudXp(d.totalXp);
    }).catch(() => {});
  }, []);

  const downloadBackup = () => {
    try {
      const store: Record<string, string> = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("lf_")) {
          const v = localStorage.getItem(k);
          if (v !== null) store[k] = v;
        }
      }
      const data = { app: "lingo-family", v: 2, at: new Date().toISOString(), store };
      const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `lingo-family-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    } catch {}
  };

  const restoreBackup = (f: File | undefined) => {
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const data = JSON.parse(String(rd.result));
        if (!data || data.app !== "lingo-family" || typeof data.store !== "object") { alert("❌ فایل پشتیبان معتبر نیست"); return; }
        for (const [k, v] of Object.entries(data.store as Record<string, unknown>)) {
          try {
            if (!k.startsWith("lf_")) continue;
            if (typeof v === "string") localStorage.setItem(k, v);
            else if (v !== null) localStorage.setItem(k, JSON.stringify(v));
          } catch {}
        }
        setProfile(getProfile()); setDone(getDone()); setWeek(weeklySeries());
        alert("✅ پشتیبان بازیابی شد! صفحه برای اعمال همهٔ داده‌ها بارگذاری مجدد می‌شود.");
        window.location.reload();
      } catch { alert("❌ فایل پشتیبان معتبر نیست"); }
    };
    rd.readAsText(f);
  };

  const totalUnits = SEED_BOOKS.reduce((s, b) => s + b.units.length, 0);
  const doneCount = Object.keys(done).length;
  const pct = Math.round((doneCount / totalUnits) * 100);
  const xp = profile.xp || doneCount * 40;
  const level = xp > 2000 ? "🏆 قهرمان" : xp > 1000 ? "🌟 حرفه‌ای" : xp > 400 ? "🚀 فعال" : xp > 100 ? "🌱 در حال رشد" : "🐣 تازه‌کار";
  const maxW = Math.max(10, ...week.map((w) => w.xp));

  const completedBooks = useMemo(() => SEED_BOOKS.filter((b) => {
    const ids = b.units.map((u) => b.level * 100 + u.position);
    return ids.every((id) => done[String(id)]);
  }), [done]);

  const saveName = () => {
    if (!name.trim()) return;
    const p = { ...profile, name: name.trim() };
    localStorage.setItem("lf_profile", JSON.stringify(p));
    setProfile(p); setName("");
    if (!PAGES_EXPORT) fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: p.name }) }).catch(() => {});
  };

  const pickEmoji = (e: string) => {
    const p = { ...profile, emoji: e };
    localStorage.setItem("lf_profile", JSON.stringify(p));
    setProfile(p);
    if (!PAGES_EXPORT) fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ emoji: e }) }).catch(() => {});
  };

  const toggleReminder = async () => {
    try {
      if (!reminder) {
        if ("Notification" in window) {
          const perm = await Notification.requestPermission();
          if (perm === "granted") { new Notification("🦊 لینگو فمیلی", { body: "یادآور فعال شد! هر روز همین موقع ۱۵ دقیقه انگلیسی بخوان 📚" }); }
        }
        localStorage.setItem("lf_reminder", "1");
        setReminder(true);
      } else { localStorage.setItem("lf_reminder", "0"); setReminder(false); }
    } catch {}
  };

  const badges = [
    { e: "🔥", t: "۷ روز پیاپی", ok: (profile.streak || 0) >= 1 },
    { e: "📖", t: "۵ درس", ok: doneCount >= 5 },
    { e: "🎯", t: "نمره کامل", ok: Object.values(done).some((d) => d.score === d.total && d.total > 0) },
    { e: "📅", t: "چالش روزانه", ok: (() => { try { return localStorage.getItem("lf_daily_done") === dailySeed(); } catch { return false; } })() },
    { e: "🏆", t: "اتمام یک کتاب", ok: completedBooks.length > 0 },
    { e: "🌟", t: "۱۰۰۰ XP", ok: xp >= 1000 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📊 داشبورد پیشرفت من</h1>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="rounded-3xl btn-magic text-white p-6 text-center">
          <div className="text-5xl">{profile.emoji}</div>
          <div className="font-black text-xl mt-1">{profile.name}</div>
          <div className="text-xs bg-white/20 inline-block px-3 py-1 rounded-full mt-1 font-black">{level}</div>
          <div className="mt-2 flex gap-1 justify-center flex-wrap">
            {EMOJIS.slice(0, 8).map((e) => (
              <button key={e} onClick={() => pickEmoji(e)} className={`text-xl p-1 rounded-lg ${profile.emoji === e ? "bg-white/30" : ""}`}>{e}</button>
            ))}
          </div>
          <div className="mt-2 flex gap-2 justify-center">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="...اسمت" className="px-3 py-1.5 rounded-xl text-sm text-slate-900 w-28" />
            <button onClick={saveName} className="px-3 py-1.5 rounded-xl bg-white/25 text-xs font-black">ثبت ✏️</button>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 border shadow text-center">
          <div className="font-black text-sm text-slate-500">⭐ مجموع XP</div>
          <div className="font-black text-5xl text-indigo-600">{faNum(xp)}</div>
          <div className="mt-2 h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-amber-400 to-orange-500" style={{ width: `${Math.min(100, (xp / 2000) * 100)}%` }} /></div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">تا قهرمان: {faNum(Math.max(0, 2000 - xp))} XP مانده</div>
          <button onClick={toggleReminder} className={`mt-3 px-4 py-2 rounded-2xl text-xs font-black ${reminder ? "bg-emerald-100 text-emerald-700" : "bg-slate-100"}`}>{reminder ? "🔔 یادآور روزانه فعال است" : "🔕 فعال‌سازی یادآور مطالعه"}</button>
        </div>
        <div className="bg-white rounded-3xl p-6 border shadow text-center">
          <div className="font-black text-sm text-slate-500">📈 فعالیت ۷ روز اخیر</div>
          <div className="mt-3 flex items-end justify-center gap-2 h-28">
            {week.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="text-[10px] font-black text-indigo-600">{d.xp > 0 ? faNum(d.xp) : ""}</div>
                <div className="chart-bar w-8 rounded-t-xl bg-gradient-to-t from-indigo-500 to-fuchsia-400" style={{ height: `${Math.max(6, (d.xp / maxW) * 80)}px`, opacity: d.xp ? 1 : 0.25 }} />
                <div className="text-[10px] font-bold text-slate-400">{d.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 text-sm font-black">{faNum(doneCount)} از {faNum(totalUnits)} درس ({faNum(pct)}٪) • 🔥 {faNum(profile.streak || 1)} روز</div>
        </div>
      </div>

      <h2 className="mt-8 font-black text-xl">🏅 مدال‌های من {faNum(medals ? medals.filter((m) => m.earned).length : badges.filter((b) => b.ok).length)} از {faNum((medals ?? []).length || badges.length)}</h2>
      {placed && (
        <div className="mt-2 inline-flex items-center gap-2 text-xs font-black bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full">🎯 آخرین تعیین سطح: {placed.cefr} (نمره {faNum(placed.score)} از {faNum(placed.total)}) <Link href="/placement" className="underline">تلاش دوباره</Link></div>
      )}
      <div className="mt-3 grid grid-cols-3 md:grid-cols-6 gap-3">
        {(medals ?? badges.map((b) => ({ key: b.t, emoji: b.e, title: b.t, desc: "", earned: b.ok }))).map((b) => (
          <div key={b.key} title={b.desc} className={`rounded-3xl p-4 text-center border ${b.earned ? "bg-amber-50 border-amber-300 shadow" : "bg-slate-50 opacity-50 grayscale"}`}>
            <div className="text-4xl">{b.emoji}</div><div className="text-[11px] font-black mt-1">{b.title}</div>
            <div className="text-[10px] font-bold">{b.earned ? "✅ گرفته شد" : `🔒 ${b.desc || "قفل"}`}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2 flex-wrap">
        <Link href="/games" className="px-5 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">📅 چالش روزانه امروز</Link>
        <Link href="/placement" className="px-5 py-2.5 rounded-2xl bg-white border text-sm font-black">🎯 تعیین سطح</Link>
        {cloudXp !== null && <span className="px-5 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-black">☁️ سرور: {cloudXp} XP</span>}
        {cloudLessons !== null && <span className="px-5 py-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 text-sm font-black">☁️ درس‌های سرور: {cloudLessons}</span>}
      </div>

      {feed.length > 0 && (
        <div className="mt-6 bg-white rounded-3xl p-5 border shadow">
          <div className="font-black text-sm">🕒 آخرین فعالیت‌ها (سرور)</div>
          <div className="mt-2 flex gap-2 flex-wrap">
            {feed.map((f, idx) => (
              <span key={idx} className="text-[11px] font-black bg-slate-100 px-3 py-1.5 rounded-full">{ACT_LABEL[f.activity] || f.activity} • +{f.xp} • {String(f.createdAt || "").slice(5, 16).replace("T", " ")}</span>
            ))}
          </div>
        </div>
      )}

      <h2 className="mt-8 font-black text-xl">📚 پیشرفت هر کتاب</h2>
      <div className="mt-3 grid md:grid-cols-2 gap-4">
        {SEED_BOOKS.map((b) => {
          const ids = b.units.map((u) => b.level * 100 + u.position);
          const d = ids.filter((id) => done[String(id)]).length;
          const p = Math.round((d / ids.length) * 100);
          const complete = d === ids.length;
          return (
            <div key={b.slug} className="bg-white rounded-3xl p-4 border shadow flex gap-4 items-center">
              <ResponsiveImg src={b.cover} variant="cover" sizes="80px" className="w-20 h-20 rounded-2xl object-cover" alt={b.titleFa} />
              <div className="flex-1">
                <div className="font-black text-sm">{b.titleFa} {complete && "🏆"}</div>
                <div className="text-[11px] text-slate-500 font-bold">{faNum(d)} از {faNum(ids.length)} درس</div>
                <div className="mt-1.5 h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${p}%`, background: b.color }} /></div>
                <div className="mt-2 flex gap-2">
                  <Link href={`/books/${b.slug}`} className="text-[11px] font-black text-indigo-600">ادامه 📚</Link>
                  {complete && <button onClick={() => setCert(b.titleFa)} className="text-[11px] font-black text-amber-600">🎓 گرفتن گواهی</button>}
                </div>
              </div>
              <div className="font-black text-xl" style={{ color: b.color }}>{faNum(p)}٪</div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl bg-white border shadow p-6 flex items-center justify-between flex-wrap gap-3 no-print">
        <div className="font-black">🖨️ کارنامه والدین</div>
        <p className="text-xs text-slate-500 w-full">چاپ شامل نمرات هر درس، XP و مدال‌هاست — مناسب ارائه به معلم.</p>
        <button onClick={() => window.print()} className="px-6 py-2.5 rounded-2xl bg-slate-900 text-white text-sm font-black">چاپ کارنامه 🖨️</button>
        <Link href="/flashcards" className="px-6 py-2.5 rounded-2xl bg-indigo-100 text-indigo-700 text-sm font-black">مرور فلش‌کارت 🃏</Link>
        <button onClick={downloadBackup} className="px-6 py-2.5 rounded-2xl bg-emerald-100 text-emerald-700 text-sm font-black">💾 دانلود پشتیبان</button>
        <label className="px-6 py-2.5 rounded-2xl bg-amber-100 text-amber-800 text-sm font-black cursor-pointer">📥 بازیابی<input type="file" accept="application/json" className="hidden" onChange={(e) => { restoreBackup(e.target.files?.[0]); e.target.value = ""; }} /></label>
      </div>

      <div className="mt-4 rounded-3xl bg-slate-900 text-white p-6">
        <div className="font-black">🧠 تحلیل هوشمند + پیشنهاد بعدی</div>
        <p className="text-sm text-slate-300 mt-2 leading-7">
          {doneCount === 0 ? "هنوز درسی را کامل نکرده‌ای! پیشنهاد: از استارتر درس ۱ شروع کن — فقط ۱۰ دقیقه طول می‌کشد." :
            doneCount < 6 ? `عالی! ${doneCount} درس تمام شده. امروز اول کارت‌های سررسیده لایتنر را مرور کن (⏳)، بعد درس بعدی.` :
              `فوق‌العاده! ${doneCount} درس کامل شده و ${completedBooks.length} کتاب تمام کرده‌ای. برای قهرمان شدن روزی ۱۵ دقیقه + چالش روزانه کافی است!`}
        </p>
      </div>

      {cert && (
        <div className="fixed inset-0 z-[70] bg-black/60 grid place-items-center p-4" onClick={() => setCert(null)}>
          <div className="cert-frame rounded-[2rem] p-10 max-w-md w-full text-center text-slate-900 anim-pop" onClick={(e) => e.stopPropagation()}>
            <div className="text-6xl">🎓</div>
            <div className="font-black text-2xl mt-2">گواهی پایان کتاب</div>
            <div className="mt-3 text-lg">این گواهی به <b>{profile.name} {profile.emoji}</b> تقدیم می‌شود</div>
            <div className="mt-1 text-sm">برای اتمام کامل کتاب <b>{cert}</b> 🏆</div>
            <div className="mt-3 font-en font-black text-indigo-700">LINGO FAMILY • Family and Friends</div>
            <div className="mt-4 flex gap-2 justify-center no-print">
              <button onClick={() => window.print()} className="px-5 py-2 rounded-2xl bg-amber-400 font-black text-sm">چاپ 🖨️</button>
              <button onClick={() => setCert(null)} className="px-5 py-2 rounded-2xl bg-slate-100 font-black text-sm">بستن</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
