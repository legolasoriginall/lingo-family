import Link from "next/link";

const VIDEOS = [
  { title: "Alphabet & Phonics", channel: "BBC Learning English", url: "https://www.youtube.com/@bbclearningenglish", emoji: "🔤" },
  { title: "English Grammar in Use", channel: "English with Lucy", url: "https://www.youtube.com/@EnglishwithLucy", emoji: "🧠" },
  { title: "Pronunciation Training", channel: "Rachel's English", url: "https://www.youtube.com/@rachelsenglish", emoji: "🎤" },
  { title: "Vocabulary Builder", channel: "VOA Learning English", url: "https://www.youtube.com/@VOALearningEnglish", emoji: "📚" },
  { title: "Listening Practice", channel: "TED-Ed", url: "https://www.youtube.com/@TEDEd", emoji: "🎧" },
  { title: "Kids English Songs", channel: "Super Simple Songs", url: "https://www.youtube.com/@SuperSimpleSongs", emoji: "🎵" },
  { title: "6 Minute English", channel: "BBC Learning English", url: "https://www.youtube.com/playlist?list=PLcetZ6gSk969gF-P5n90HhV2FSHq0v0fH", emoji: "⏱️" },
  { title: "Grammar Lessons", channel: "Learn English with Emma", url: "https://www.youtube.com/@LearnEnglishwithEmma", emoji: "📐" },
  { title: "English in a Minute", channel: "BBC Learning English", url: "https://www.youtube.com/playlist?list=PLcetZ6gSk969Xh0NEZ8G6xL5V5l5X5l5X", emoji: "⏱️" },
  { title: "Pronunciation", channel: "English with Lucy", url: "https://www.youtube.com/@EnglishwithLucy", emoji: "🗣️" },
  { title: "Kids Songs", channel: "Super Simple Songs", url: "https://www.youtube.com/@SuperSimpleSongs", emoji: "🎵" },
  { title: "News in English", channel: "VOA Learning English", url: "https://www.youtube.com/@VOALearningEnglish", emoji: "📰" },
];

const CHANNEL = {
  bbc: "https://www.youtube.com/@bbclearningenglish",
  lucy: "https://www.youtube.com/@EnglishwithLucy",
  rachel: "https://www.youtube.com/@rachelsenglish",
  voa: "https://www.youtube.com/@VOALearningEnglish",
  ted: "https://www.youtube.com/@TEDEd",
  sss: "https://www.youtube.com/@SuperSimpleSongs",
};

/** لینک‌های پایدار کانال به‌جای امبد جست‌وجویی یوتیوب (امبد جست‌وجو ممکن است خطا بدهد). */
const EMBEDS = [
  { title: "Alphabet songs", channel: "BBC Learning English", url: CHANNEL.bbc, emoji: "🔤" },
  { title: "Colors", channel: "Super Simple Songs", url: CHANNEL.sss, emoji: "🎨" },
  { title: "Numbers", channel: "Super Simple Songs", url: CHANNEL.sss, emoji: "🔢" },
  { title: "Phonics", channel: "BBC Learning English", url: CHANNEL.bbc, emoji: "🔊" },
  { title: "Greetings", channel: "English with Lucy", url: CHANNEL.lucy, emoji: "👋" },
  { title: "Stories", channel: "TED-Ed", url: CHANNEL.ted, emoji: "📖" },
  { title: "Vocabulary", channel: "VOA Learning English", url: CHANNEL.voa, emoji: "📚" },
  { title: "Grammar", channel: "English with Lucy", url: CHANNEL.lucy, emoji: "🧠" },
  { title: "Listening", channel: "TED-Ed", url: CHANNEL.ted, emoji: "🎧" },
  { title: "Speaking", channel: "English with Lucy", url: CHANNEL.lucy, emoji: "🗣️" },
  { title: "Idioms", channel: "BBC Learning English", url: CHANNEL.bbc, emoji: "💬" },
  { title: "IELTS", channel: "English with Lucy", url: CHANNEL.lucy, emoji: "🎓" },
  { title: "Pronunciation", channel: "Rachel's English", url: CHANNEL.rachel, emoji: "🎤" },
  { title: "Travel English", channel: "VOA Learning English", url: CHANNEL.voa, emoji: "✈️" },
];

const ANIMS = [
  { word: "Hello", fa: "سلام", color: "from-blue-500 to-indigo-600" },
  { word: "Learn", fa: "یاد بگیر", color: "from-emerald-400 to-teal-600" },
  { word: "Speak", fa: "حرف بزن", color: "from-fuchsia-500 to-pink-600" },
  { word: "Read", fa: "بخوان", color: "from-amber-400 to-orange-600" },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const NUMBERS = ["1","2","3","4","5","6","7","8","9","10"];
const COLORS = ["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7","#ec4899"];
const VERBS = ["run","jump","read","write","speak","listen","play","learn"];
const PHRASES = ["Hello!","Thank you.","How are you?","I don't know.","See you!"];

export default function MediaPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-black">🎬 انیمیشن و فیلم آموزشی</h1>
        <p className="text-slate-500 mt-2 text-sm">انیمیشن‌های آموزشی + کانال‌های ویدیویی انگلیسی</p>
      </div>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">✨ انیمیشن‌های آموزشی</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ANIMS.map((a) => (
            <div key={a.word} className={`rounded-3xl p-6 text-white text-center shadow-lg bg-gradient-to-br ${a.color} card-hover`}>
              <div className="text-5xl font-black font-en anim-wiggle inline-block">{a.word}</div>
              <div className="mt-2 text-sm font-bold">{a.fa}</div>
              <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-white animate-pulse" style={{ width: "70%" }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">🔤 انیمیشن الفبا</h2>
        <div className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-13 gap-2">
          {ALPHABET.map((l, i) => (
            <div key={l} className="rounded-2xl bg-white border shadow p-3 text-center font-black font-en text-xl text-indigo-600 card-hover animate-pulse" style={{ animationDelay: `${i * 0.05}s` }}>
              {l}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">🔢 انیمیشن اعداد</h2>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {NUMBERS.map((n, i) => (
            <div key={n} className="rounded-2xl bg-white border shadow p-3 text-center font-black font-en text-2xl text-indigo-600 card-hover animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>
              {n}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">🎨 انیمیشن رنگ‌ها</h2>
        <div className="flex flex-wrap gap-3">
          {COLORS.map((c, i) => (
            <div key={c} className="w-12 h-12 rounded-full shadow-lg animate-bounce" style={{ background: c, animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">🎬 ویدیوهای پیشنهادی هر موضوع (لینک پایدار کانال)</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {EMBEDS.map((e) => (
            <a key={e.title} href={e.url} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white border shadow p-4 card-hover block">
              <div className="text-3xl">{e.emoji}</div>
              <div className="font-black text-sm mt-2">{e.title}</div>
              <div className="font-en text-xs text-slate-500 mt-1" dir="ltr">{e.channel}</div>
              <div className="mt-2 text-indigo-600 font-bold text-xs">تماشا در یوتیوب ←</div>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">🏃 انیمیشن افعال</h2>
        <div className="flex flex-wrap gap-2">
          {VERBS.map((v, i) => (
            <span key={v} className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-en font-black animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>{v}</span>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">💬 انیمیشن عبارت‌ها</h2>
        <div className="flex flex-wrap gap-2">
          {PHRASES.map((p, i) => (
            <span key={p} className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-black animate-bounce" style={{ animationDelay: `${i * 0.15}s` }}>{p}</span>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-black mb-4">🧠 انیمیشن گرامر (زمان)</h2>
        <div className="bg-white rounded-3xl p-6 border shadow">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">Past</span>
            <span className="text-slate-400">→</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">Present</span>
            <span className="text-slate-400">→</span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-bold text-sm">Future</span>
          </div>
          <p className="mt-3 text-sm text-slate-500">انیمیشن نشان می‌دهد زمان چگونه از گذشته به حال و آینده می‌رود.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-black mb-4">📺 کانال‌های ویدیویی پیشنهادی</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VIDEOS.map((v) => (
            <a key={v.title} href={v.url} target="_blank" rel="noopener noreferrer" className="bg-white rounded-3xl p-5 border border-slate-100 shadow card-hover block">
              <div className="text-4xl mb-2">{v.emoji}</div>
              <div className="font-black">{v.title}</div>
              <div className="text-[13px] text-slate-500 mt-1">{v.channel}</div>
              <div className="mt-3 text-indigo-600 font-bold text-sm">باز کردن در یوتیوب ←</div>
            </a>
          ))}
        </div>
      </section>

      <div className="mt-10 text-center">
        <Link href="/" className="text-indigo-600 font-black text-sm">← بازگشت به خانه</Link>
      </div>
    </div>
  );
}