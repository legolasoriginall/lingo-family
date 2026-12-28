import { COURSE_STEPS } from "../src/lib/course";
import { existsSync } from "node:fs";
import { IDIOMS } from "../src/lib/idioms";
import { PHRASAL_VERBS } from "../src/lib/phrasal-verbs";
import { SITUATIONS } from "../src/lib/situations";
import { ROLEPLAYS_ALL } from "../src/lib/roleplay";
import { READING_PASSAGES } from "../src/lib/reading-passages";
import { WRITING_PROMPTS } from "../src/lib/writing";
import { ALL_TIPS } from "../src/lib/study-tips-all";
import { PREPOSITIONS } from "../src/lib/prepositions";
import { COLLOCATIONS } from "../src/lib/collocations";
import { CONFUSING_PAIRS } from "../src/lib/confusing-words";
import { MINIMAL_PAIRS } from "../src/lib/minimal-pairs";
import { IRREGULAR_VERBS } from "../src/lib/irregular-verbs";
import { LINKING_WORDS } from "../src/lib/linking-words";
import { CORE_WORDS } from "../src/lib/core-words";
import { KIDS_ALPHABET, KIDS_NUMBERS, KIDS_ORDINALS, KIDS_COLORS, KIDS_DAYS, KIDS_MONTHS, KIDS_SHAPES, KIDS_FAMILY, KIDS_PHRASES, KIDS_POEMS } from "../src/lib/kids";
import { WORD_PACKS, ALL_PACK_WORDS } from "../src/lib/word-packs";
import { SEED_BOOKS } from "../src/lib/family-data";

const issues: string[] = [];
const dup = (label: string, values: string[]) => {
  const seen = new Map<string, number>();
  for (const v of values) seen.set(v, (seen.get(v) ?? 0) + 1);
  for (const [v, n] of seen) if (n > 1) issues.push(`${label}: «${v}» ×${n}`);
};

dup("idiom", IDIOMS.map((i) => i.en));
dup("phrasal", PHRASAL_VERBS.map((p) => p.en));
dup("situation id", SITUATIONS.map((s) => s.id));
dup("roleplay id", ROLEPLAYS_ALL.map((r) => r.id));
dup("reading id", READING_PASSAGES.map((p) => p.id));
dup("writing id", WRITING_PROMPTS.map((w) => w.id));
dup("tip", ALL_TIPS.map((t) => t.t));
dup("pack id", WORD_PACKS.map((p) => p.id));
dup("pack title", WORD_PACKS.map((p) => p.titleFa));
dup("preposition id", PREPOSITIONS.map((p) => p.id));
dup("preposition head", PREPOSITIONS.map((p) => p.head));
dup("collocation id", COLLOCATIONS.map((c) => c.id));
dup("collocation en", COLLOCATIONS.map((c) => c.en));
dup("confusing id", CONFUSING_PAIRS.map((c) => c.id));
dup("confusing pair", CONFUSING_PAIRS.map((c) => `${c.a.w}-${c.b.w}`));
dup("minimal pair id", MINIMAL_PAIRS.map((m) => m.id));
dup("minimal pair ipa", MINIMAL_PAIRS.map((m) => `${m.a}|${m.b}`));
dup("irregular verb", IRREGULAR_VERBS.map((v) => v.b));
dup("linking id", LINKING_WORDS.map((l) => l.id));
dup("linking word", LINKING_WORDS.map((l) => l.word));
dup("core word", CORE_WORDS.map((c) => c.en));
dup("kid letter", KIDS_ALPHABET.map((k) => k.letter));
dup("kid number", KIDS_NUMBERS.map((k) => k.en));
dup("kid ordinal", KIDS_ORDINALS.map((k) => k.en));
dup("kid color", KIDS_COLORS.map((k) => k.en));
dup("kid day", KIDS_DAYS.map((k) => k.en));
dup("kid month", KIDS_MONTHS.map((k) => k.en));
dup("kid shape", KIDS_SHAPES.map((k) => k.en));
dup("kid family", KIDS_FAMILY.map((k) => k.en));
dup("kid phrase", KIDS_PHRASES.map((k) => k.en));
dup("kid poem", KIDS_POEMS.map((k) => k.title));
dup("pack word", ALL_PACK_WORDS.map((w) => w.en));
for (const s of SITUATIONS) dup(`situation ${s.id}`, s.lines.map((l) => l.en));
for (const p of READING_PASSAGES) dup(`reading ${p.id}`, p.questions.map((q) => q.qEn));
for (const b of SEED_BOOKS) for (const u of b.units) {
  dup(`unit ${b.slug}-${u.position} vocab`, u.vocab.map((v) => v.en));
  dup(`unit ${b.slug}-${u.position} quiz`, u.questions.map((q) => q.qEn));
}

const stats = {
  idioms: IDIOMS.length,
  phrasal: PHRASAL_VERBS.length,
  situations: SITUATIONS.length,
  situationLines: SITUATIONS.reduce((n, s) => n + s.lines.length, 0),
  roleplays: ROLEPLAYS_ALL.length,
  readings: READING_PASSAGES.length,
  readingQuestions: READING_PASSAGES.reduce((n, p) => n + p.questions.length, 0),
  writingPrompts: WRITING_PROMPTS.length,
  prepositions: PREPOSITIONS.length,
  collocations: COLLOCATIONS.length,
  confusingPairs: CONFUSING_PAIRS.length,
  minimalPairs: MINIMAL_PAIRS.length,
  irregularVerbs: IRREGULAR_VERBS.length,
  linkingWords: LINKING_WORDS.length,
  coreWords: CORE_WORDS.length,
  kidsLetters: KIDS_ALPHABET.length,
  kidsNumbers: KIDS_NUMBERS.length,
  kidsOrdinals: KIDS_ORDINALS.length,
  kidsColors: KIDS_COLORS.length,
  kidsDays: KIDS_DAYS.length,
  kidsMonths: KIDS_MONTHS.length,
  kidsShapes: KIDS_SHAPES.length,
  kidsFamily: KIDS_FAMILY.length,
  kidsPhrases: KIDS_PHRASES.length,
  kidsPoems: KIDS_POEMS.length,
  tips: ALL_TIPS.length,
  packs: WORD_PACKS.length,
  packWords: ALL_PACK_WORDS.length,
};
console.log(JSON.stringify(stats, null, 2));
const missingLinks = [...new Set(COURSE_STEPS.flatMap((c) => [c.learn.href, c.practice.href]))].filter(
  (h) => !existsSync(`src/app${h}/page.tsx`),
);
if (missingLinks.length) {
  console.error(`❌ course links to missing routes: ${missingLinks.join(", ")}`);
  process.exit(1);
}

if (issues.length) {
  console.error(`❌ ${issues.length} duplicate(s):`);
  for (const i of issues.slice(0, 40)) console.error(" •", i);
  process.exit(1);
}
console.log("✅ no duplicates");
