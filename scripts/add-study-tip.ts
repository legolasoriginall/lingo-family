import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const file = path.resolve(process.cwd(), "content/tips/study-tips.json");

const [emoji, cat, title, description] = process.argv.slice(2);
if (!emoji || !cat || !title || !description) {
  console.error("Usage: npx tsx scripts/add-study-tip.ts <emoji> <category> <title> <description>");
  process.exit(1);
}

type Tip = { e: string; cat: string; t: string; d: string };
const tips = JSON.parse(readFileSync(file, "utf8")) as Tip[];

if (tips.some((t) => t.t === title)) {
  console.error(`❌ duplicate tip title: ${title}`);
  process.exit(1);
}
if (tips.some((t) => t.e === emoji && t.t === title)) {
  console.error("❌ exact duplicate");
  process.exit(1);
}

tips.push({ e: emoji, cat, t: title, d: description });
writeFileSync(file, JSON.stringify(tips, null, 2) + "\n", "utf8");
console.log(`✅ added tip: ${title} (${tips.length} total)`);
console.log("Run: npx tsx scripts/validate-content.ts");