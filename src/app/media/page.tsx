import Link from "next/link";

const VIDEOS = [
  { title: "Alphabet & Phonics (BBC)", channel: "BBC Learning English", url: "https://www.youtube.com/@bbclearningenglish", emoji: "🔤" },
  { title: "English Grammar in Use", channel: "English with Lucy", url: "https://www.youtube.com/@EnglishwithLucy", emoji: "🧠" },
  { title: "Pronunciation Training", channel: "Rachel's English", url: "https://www.youtube.com/@rachelsenglish", emoji: "🎤" },
  { title: "Vocabulary Builder", channel: "VOA Learning English", url: "https://www.youtube.com/@VOALearningEnglish", emoji: "📚" },
  { title: "Listening Practice", channel: "TED-Ed", url: "https://www.youtube.com/@TEDEd", emoji: "🎧" },
  { title: "Kids English Songs", channel: "Super Simple Songs", url: "https://www.youtube.com/@SuperSimpleSongs", emoji: "🎵" },
];

const ANIMS = [
  { word: "Hello", fa: "سلام", color: "from-blue-500 to-indigo-600" },
  { word: "Learn", fa: "یاد بگیر", color: "from-emerald-400 to-teal-600" },
  { word: "Speak", fa: "حرف بزن", color: "from-fuchsia-500 to-pink-600" },
  { word: "Read", fa: "بخوان", color: "from-amber-400 to-orange-600" },
];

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