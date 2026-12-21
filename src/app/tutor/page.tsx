"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { answerQuery, randomQuiz, TUTOR_CHIPS, type TutorQuizQ } from "@/lib/tutor";
import { speak, addXP } from "@/lib/client";
import { ShareButton } from "@/components/extras";

type Msg = { role: "user" | "tutor"; text: string; speakEn?: string; link?: { href: string; label: string } };
type Quiz = { list: TutorQuizQ[]; i: number; picked: number | null; score: number; fin: boolean };

const FA_DIGITS = ["۱", "۲", "۳", "۴"];

export default function TutorPage() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState<string[]>(TUTOR_CHIPS);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMsgs([{
      role: "tutor",
      text: "سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو که همه ۹۰ درس و ۷۲۰ واژه را بلدم!\nبپرس، می‌خواهی چه چیزی یاد بگیری؟",
    }]);
  }, []);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, quiz]);

  const push = (m: Msg) => setMsgs((p) => [...p, m]);

  const startQuiz = () => {
    const list = randomQuiz(5);
    setQuiz({ list, i: 0, picked: null, score: 0, fin: false });
    push({ role: "tutor", text: "باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!" });
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    push({ role: "user", text });
    setInput("");
    if (/آزمون|تست|کوییز|سوال بپرس|امتحان/.test(text)) { startQuiz(); return; }
    const r = answerQuery(text);
    push({ role: "tutor", text: r.text, speakEn: r.speakEn, link: r.link });
    setChips(r.chips);
    if (r.speakEn) speak(r.speakEn);
  };

  const pickQuiz = (idx: number) => {
    if (!quiz || quiz.picked !== null || quiz.fin) return;
    const q = quiz.list[quiz.i];
    const ok = idx === q.answer;
    if (ok) { addXP(10); }
    setQuiz({ ...quiz, picked: idx, score: ok ? quiz.score + 1 : quiz.score });
  };

  const nextQuiz = () => {
    if (!quiz) return;
    if (quiz.i + 1 >= quiz.list.length) {
      setQuiz({ ...quiz, fin: true });
      addXP(30);
      push({ role: "tutor", text: `🏁 آزمون تمام شد! نمره‌ات: ${quiz.score} از ${quiz.list.length}\n${quiz.score >= 4 ? "فوق‌العاده‌ای ستاره من! 🌟" : quiz.score >= 2 ? "خوب بود! یه کم مرور و دوباره! 💪" : "اشکالی ندارد! با هم مرور می‌کنیم 📚"}` });
      setChips(["دوباره آزمون بگیر 📝", "یه کلمه یادم بده 🎲", "یه داستان بگو 📖"]);
    } else setQuiz({ ...quiz, i: quiz.i + 1, picked: null });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (!quiz || quiz.fin || quiz.picked !== null) return;
      const n = ["1", "2", "3", "4"].indexOf(e.key);
      if (n >= 0 && n < quiz.list[quiz.i].options.length) pickQuiz(n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const q = quiz && !quiz.fin ? quiz.list[quiz.i] : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="rounded-[2rem] overflow-hidden border shadow-xl bg-white">
        <div className="btn-magic text-white px-6 py-4 flex items-center gap-3">
          <span className="text-4xl anim-wiggle inline-block">🦉</span>
          <div>
            <div className="font-black text-lg">استاد هوهو — معلم هوشمند تو</div>
            <div className="text-[11px] text-white/75 font-bold">۷۲۰ واژه • گرامر ۹۰ درس • داستان • آزمون • تلفظ 🔊</div>
          </div>
          <span className="mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full">● آنلاین</span>
        </div>

        <div className="h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-start flex-row-reverse" : "justify-start"}`}>
              <span className="text-2xl ml-2 shrink-0">{m.role === "user" ? "🧒" : "🦉"}</span>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${m.role === "user" ? "btn-magic text-white" : "bg-white border"}`}>
                <div className="font-bold">{m.text}</div>
                <div className="mt-1.5 flex gap-1.5 flex-wrap">
                  {m.speakEn && <button onClick={() => speak(m.speakEn!)} className={`text-[11px] font-black px-2.5 py-1 rounded-lg ${m.role === "user" ? "bg-white/20" : "bg-indigo-50 text-indigo-700"}`}>🔊 تلفظ</button>}
                  {m.link && <Link href={m.link.href} className={`text-[11px] font-black px-2.5 py-1 rounded-lg ${m.role === "user" ? "bg-white/20" : "bg-amber-100 text-amber-800"}`}>{m.link.label}</Link>}
                </div>
              </div>
            </div>
          ))}

          {q && (
            <div className="bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop">
              <div className="flex justify-between text-[11px] font-black text-slate-500"><span>سوال {quiz!.i + 1} از {quiz!.list.length} • {q.bookFa}</span><span>⭐ {quiz!.score}</span></div>
              <div className="mt-1 font-black text-sm">{q.qFa}</div>
              <div className="font-en font-bold text-sm mt-0.5" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
              <div className="mt-2 grid gap-1.5">
                {q.options.map((op, idx) => {
                  const done = quiz!.picked !== null;
                  const isAns = done && idx === q.answer;
                  const isWrong = quiz!.picked === idx && idx !== q.answer;
                  return (
                    <button key={idx} onClick={() => pickQuiz(idx)} disabled={done}
                      className={`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${isAns ? "border-emerald-400 bg-emerald-50" : isWrong ? "border-rose-400 bg-rose-50" : "border-slate-100 bg-slate-50/60"}`}>
                      <span className="font-en font-black text-[11px] ml-1.5">{FA_DIGITS[idx]}.</span> {op}
                    </button>
                  );
                })}
              </div>
              {quiz!.picked !== null && (
                <div className="mt-2">
                  <div className="text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2">💡 {q.explainFa} <span className="text-slate-400">({q.unitFa})</span></div>
                  <button onClick={nextQuiz} className="mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm">{quiz!.i + 1 >= quiz!.list.length ? "🏁 پایان" : "بعدی ←"}</button>
                </div>
              )}
            </div>
          )}
          {quiz?.fin && (
            <div className="flex justify-center"><ShareButton text={`🦉 استاد هوهو از من آزمون گرفت: ${quiz.score} از ${quiz.list.length} 🏆`} /></div>
          )}
          <div ref={bottom} />
        </div>

        <div className="p-3 border-t bg-white">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-cute pb-2">
            {chips.map((c) => (
              <button key={c} onClick={() => send(c)} className="whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100">{c}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="...از استاد بپرس (مثل: apple یعنی چی؟)" className="flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm" />
            <button onClick={() => send(input)} className="px-5 py-3 rounded-2xl btn-magic text-white font-black">➤</button>
          </div>
        </div>
      </div>
      <p className="text-center text-[11px] text-slate-400 font-bold mt-3">استاد هوهو همه مطالب ۶ کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨</p>
    </div>
  );
}
