import type { Metadata } from "next";
import Link from "next/link";
import { ParentDashboard } from "@/components/parent-dashboard";

const TITLE = "راهنمای والدین";
const DESCRIPTION = "نقشهٔ راه والدین برای همراهی کودک در یادگیری انگلیسی: برنامهٔ هفتگی ۱۵ دقیقه‌ای، پاسخ پرسش‌های رایج و روش تشویق.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} | لینگو فمیلی`, description: DESCRIPTION },
};

const WEEK = [
  ["شنبه", "۵ واژه جدید با فلش‌کارت + تلفظ بلند", "🃏"],
  ["یکشنبه", "گوش دادن به یک داستان + شدویینگ", "🎧"],
  ["دوشنبه", "بازی املا یا حافظه همان درس", "🎮"],
  ["سه‌شنبه", "آزمون یک درس + خواندن توضیح‌ها", "📝"],
  ["چهارشنبه", "۵ واژه جدید + مرور جعبه قرمز لایتنر", "🃏"],
  ["پنجشنبه", "گفتگو با معلم هوشمند (۵ دقیقه)", "🦉"],
  ["جمعه", "چالش روزانه + جشن پیشرفت هفته 🎉", "🏆"],
];

const FAQS = [
  { q: "روزی چقدر کافی است؟", a: "فقط ۱۵ دقیقه ولی هر روز! تحقیق‌ها می‌گویند استمرار روزانه از ۲ ساعت آخر هفته مؤثرتر است." },
  { q: "اگر فرزندم غلط زیاد داشت؟", a: "عالی است یعنی دارد یاد می‌گیرد! غلط‌ها را مسخره نکنید؛ فقط بگویید «آفرین که تلاش کردی، حالا درستش را ببینیم»." },
  { q: "فارسی حرف بزنیم یا فقط انگلیسی؟", a: "ترکیب: توضیح گرامر به فارسی اشکال ندارد، ولی واژه و جمله را همیشه با مثال انگلیسی تمرین کنید." },
  { q: "از کجا بفهمم پیشرفت کرده؟", a: "از داشبورد پیشرفت: نمودار XP، استریک و مدال‌ها. هر جمعه با هم نگاه کنید و جشن بگیرید!" },
];

export default function ParentsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">👪 راهنمای والدین</h1>
      <p className="text-center text-slate-500 text-sm mt-1">شما مهم‌ترین معلم فرزندتان هستید — این صفحه نقشه راه شماست 🗺️</p>

      <div className="mt-6 rounded-[2rem] btn-magic text-white p-6 md:p-8">
        <div className="font-black text-xl">💡 قانون طلایی: ۱۵ دقیقه × هر روز</div>
        <p className="mt-2 text-sm text-white/85 leading-7">نقش شما تدریس نیست؛ همراهی است. کنارش بنشینید، تشویقش کنید و بگذارید اپ آموزش دهد. هفته‌ای یک بار هم با هم داستان بخوانید — همین کافی است!</p>
      </div>

      <h2 className="mt-8 font-black text-xl">📅 برنامه هفتگی پیشنهادی</h2>
      <div className="mt-3 space-y-2">
        {WEEK.map(([d, t, e]) => (
          <div key={d} className="bg-white rounded-2xl border shadow p-4 flex gap-3 items-center">
            <span className="text-2xl">{e}</span>
            <span className="font-black text-sm min-w-16">{d}</span>
            <span className="text-[13px] text-slate-600">{t}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-black text-xl">🌟 ۵ روش تشویق درست</h2>
      <div className="mt-3 grid sm:grid-cols-2 gap-3">
        {[
          ["🎯", "تلاش را تشویق کنید نه نمره را", "بگویید «آفرین که ۱۵ دقیقه تمرین کردی!» نه فقط «چرا ۲۰ شدی؟»"],
          ["🏆", "گواهی را چاپ کنید", "هر کتاب که تمام شد از داشبورد گواهی بگیرید و به دیوار بزنید."],
          ["🎁", "جایزه هفتگی کوچک", "برای استریک ۷ روزه یک جایزه از قبل تعیین‌شده بدهید."],
          ["👪", "خانوادگی بازی کنید", "بازی حافظه را دو نفره انجام دهید؛ باختن شما شیرین‌ترین انگیزه است!"],
          ["📊", "جمعه‌ها مرور کنید", "نمودار هفته را با هم ببینید و برای هفته بعد یک هدف کوچک بگذارید."],
          ["😌", "مقایسه ممنوع", "هرگز با بچه دیگران مقایسه نکنید؛ فقط با هفته قبل خودش مقایسه کنید."],
        ].map(([e, t, d]) => (
          <div key={t} className="bg-white rounded-3xl p-5 border shadow card-hover">
            <div className="text-3xl">{e}</div>
            <div className="mt-1 font-black text-sm">{t}</div>
            <div className="text-[13px] text-slate-500 leading-6 mt-1">{d}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-black text-xl">❓ سوال‌های پرتکرار والدین</h2>
      <div className="mt-3 space-y-2">
        {FAQS.map((f) => (
          <div key={f.q} className="bg-white rounded-2xl border shadow p-4">
            <div className="font-black text-sm">❓ {f.q}</div>
            <div className="text-[13px] text-slate-600 leading-7 mt-1">✅ {f.a}</div>
          </div>
        ))}
      </div>

      <ParentDashboard />

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/progress" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">📊 داشبورد فرزندم</Link>
        <Link href="/roadmap" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ نقشه راه</Link>
      </div>
    </div>
  );
}
