"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { ALL_PACK_WORDS } from "@/lib/word-packs";
import { getLeitner, isDue } from "@/lib/advanced";
import { readHeroReviewWords } from "@/lib/hero-review";

type DueCard = { key: string; en: string; fa: string };

function buildWordMap(): Map<string, { en: string; fa: string }> {
  const map = new Map<string, { en: string; fa: string }>();
  for (const b of SEED_BOOKS) {
    for (const u of b.units) {
      for (const v of u.vocab) {
        map.set(`${b.slug}:${v.en}`, { en: v.en, fa: v.fa });
      }
    }
  }
  for (const w of ALL_PACK_WORDS) {
    map.set(`pack:${w.pack}:${w.en}`, { en: w.en, fa: w.fa });
  }
  for (const [key, w] of Object.entries(readHeroReviewWords())) {
    map.set(key, { en: w.en, fa: w.fa });
  }
  return map;
}

export function DueCards() {
  const [cards, setCards] = useState<DueCard[]>([]);

  useEffect(() => {
    const map = buildWordMap();
    const leitner = getLeitner();
    const due: DueCard[] = [];
    for (const key of Object.keys(leitner)) {
      if (!isDue(key)) continue;
      const w = map.get(key);
      if (w) due.push({ key, ...w });
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCards(due.slice(0, 8));
  }, []);

  if (cards.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-black">🃏 کارت‌های سررسیدهٔ امروز</h2>
          <p className="text-slate-500 mt-1 text-sm">
            {cards.length} واژه آمادهٔ مرور با تکرار هوشمند (لایتنر)
          </p>
        </div>
        <Link href="/flashcards" className="text-indigo-600 font-black text-sm whitespace-nowrap">
          همه را مرور کن ←
        </Link>
      </div>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map((c) => (
          <Link
            key={c.key}
            href="/flashcards"
            className="bg-white rounded-2xl border shadow p-4 card-hover flex items-center gap-3"
          >
            <span className="text-2xl">🃏</span>
            <span className="min-w-0">
              <span className="block font-en font-black text-indigo-700 truncate" dir="ltr" style={{ textAlign: "left" }}>
                {c.en}
              </span>
              <span className="block text-[12px] text-slate-500 truncate">{c.fa}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
