import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { faNum } from "@/lib/fa-num";
import { asset } from "@/lib/asset";
import { PrintButton } from "@/components/print-button";

export function generateStaticParams() {
  return SEED_BOOKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = SEED_BOOKS.find((x) => x.slug === slug);
  if (!b) return { title: "کتاب پیدا نشد" };
  const title = `${b.titleFa} — کتاب کامل`;
  const description = `نسخهٔ کامل و چاپی ${b.titleFa} با ${faNum(b.units.length)} درس، تصویر، داستان، ترجمه، واژه‌ها و گرامر.`;
  return { title, description, openGraph: { title: `${title} | لینگو فمیلی`, description } };
}

export default async function FullBookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = SEED_BOOKS.find((x) => x.slug === slug);
  if (!b) {
    return (
      <div className="p-10 text-center font-black">
        کتاب پیدا نشد 😢 <Link href="/books" className="text-indigo-600">بازگشت</Link>
      </div>
    );
  }

  const totalWords = b.units.reduce((sum, u) => sum + u.vocab.length, 0);
  const pdfHref = asset(`/books/pdf/${b.slug}.pdf`);
  const printImg = (src: string, width: number) => src.replace(/\.(jpe?g)$/i, `-${width}.webp`);

  return (
    <>
      <div className="no-print max-w-4xl mx-auto px-4 pt-8">
        <div className="rounded-3xl bg-white border shadow p-5 flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[220px]">
            <div className="font-black text-lg">📖 کتاب کامل {b.titleFa}</div>
            <div className="text-xs text-slate-500 leading-6 mt-1">
              همهٔ {faNum(b.units.length)} درس با تصویر، داستان، ترجمه، واژه‌ها و گرامر — آمادهٔ چاپ و ذخیره به PDF
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={pdfHref}
              download
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-indigo-600 text-white font-black text-sm"
            >
              📥 دانلود PDF کتاب
            </a>
            <PrintButton />
            <Link href={`/books/${b.slug}`} className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white border font-black text-sm">
              ← بازگشت به کتاب
            </Link>
          </div>
        </div>
      </div>

      <div className="book-doc">
        <section
          className="book-page book-cover"
          style={{ background: `linear-gradient(160deg, ${b.color}, #0f172a)` }}
        >
          <div className="book-cover-top">
            <span className="book-brand">🦊 لینگو فمیلی</span>
            <span className="book-level">سطح {faNum(b.level)} • {b.cefr}</span>
          </div>
          <div className="book-cover-main">
            <img src={b.cover} alt={b.titleFa} className="book-cover-img" />
          </div>
          <div className="book-cover-bottom">
            <div className="book-cover-title">{b.titleFa}</div>
            <div className="book-cover-en">{b.titleEn}</div>
            <div className="book-cover-tag">{b.tagline}</div>
            <div className="book-cover-meta">
              {faNum(b.units.length)} درس • {faNum(totalWords)} واژهٔ تصویری • {b.age}
            </div>
            <div className="book-cover-desc">{b.descFa}</div>
          </div>
        </section>

        <section className="book-page book-toc">
          <div className="book-head">
            <div>
              <div className="book-kicker">فهرست</div>
              <h1 className="book-h1">فهرست درس‌ها</h1>
            </div>
            <span className="book-level-chip" style={{ background: b.color }}>{b.cefr}</span>
          </div>
          <p className="book-toc-sub">{b.titleFa} — {b.titleEn}</p>
          <div className="book-toc-grid">
            {b.units.map((u) => (
              <div key={u.position} className="book-toc-item">
                <div className="book-toc-img">
                  <img src={printImg(u.image, 480)} alt={u.titleFa} />
                  <span className="book-toc-num" style={{ background: b.color }}>{faNum(u.position)}</span>
                </div>
                <div className="book-toc-title">{u.titleFa}</div>
                <div className="book-toc-en">{u.titleEn}</div>
              </div>
            ))}
          </div>
          <div className="book-foot">{b.titleFa} • صفحهٔ {faNum(2)}</div>
        </section>

        {b.units.map((u, index) => {
          const storyPage = 3 + index * 2;
          const lessonPage = storyPage + 1;
          return (
            <Fragment key={u.position}>
              <section className="book-page book-story">
                <div className="book-head">
                  <div>
                    <div className="book-kicker">درس {faNum(u.position)} • {u.themeFa}</div>
                    <h2 className="book-h2">{u.titleFa} <span>{u.titleEn}</span></h2>
                  </div>
                  <span className="book-level-chip" style={{ background: b.color }}>{b.cefr}</span>
                </div>

                <div className="book-hero">
                  <img src={u.image} alt={u.titleFa} />
                  <div className="book-hero-cap">
                    📖 {u.sFaTitle} <span>{u.sEnTitle}</span>
                  </div>
                </div>

                <div className="book-story-en" dir="ltr">{u.storyEn}</div>
                <div className="book-story-fa">{u.storyFa}</div>

                <div className="book-phrases">
                  <div className="book-box-title">💬 جمله‌های کلیدی</div>
                  <div className="book-phrases-grid">
                    {u.phrases.map((p) => (
                      <div key={p.en}>
                        <div className="book-en" dir="ltr">{p.en}</div>
                        <div className="book-fa">{p.fa}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="book-foot">{b.titleFa} • درس {faNum(u.position)} • صفحهٔ {faNum(storyPage)}</div>
              </section>

              <section className="book-page book-lesson">
                <div className="book-head">
                  <div>
                    <div className="book-kicker">درس {faNum(u.position)} • واژه‌ها و گرامر</div>
                    <h2 className="book-h2">{u.titleFa} <span>{u.titleEn}</span></h2>
                  </div>
                  <span className="book-level-chip" style={{ background: b.color }}>{b.cefr}</span>
                </div>

                <div className="book-vocab">
                  {u.vocab.map((v) => (
                    <div key={v.en} className="book-word">
                      <div className="book-word-emoji">{v.emoji}</div>
                      <div className="book-word-body">
                        <div className="book-word-en">
                          <span dir="ltr">{v.en}</span>
                          <span className="book-word-ph">{v.ph}</span>
                        </div>
                        <div className="book-word-fa">{v.fa} <span>• {v.pos}</span></div>
                        <div className="book-word-ex" dir="ltr">{v.exEn}</div>
                        <div className="book-word-exfa">{v.exFa}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="book-grammar">
                  <div className="book-box-title">
                    🧠 گرامر: {u.gFa} <span className="book-en" dir="ltr">{u.gEn}</span>
                  </div>
                  <p>{u.gExplain}</p>
                  <div className="book-gex">
                    {u.gEx.map((x) => (
                      <div key={x.en}>
                        <span className="book-en" dir="ltr">{x.en}</span>
                        <span className="book-fa">{x.fa}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="book-foot">{b.titleFa} • درس {faNum(u.position)} • صفحهٔ {faNum(lessonPage)}</div>
              </section>
            </Fragment>
          );
        })}
      </div>
    </>
  );
}
