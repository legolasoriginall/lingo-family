import { smartAnswer } from "../src/lib/tutor-smart";

const cases = ["برنامهٔ ۷ روزه", "آزمون ۵ سؤالی سریع", "جواب‌های آزمون"];
for (const c of cases) {
  const r = smartAnswer(c);
  console.log(`\n### ${c} -> ${r ? "ok" : "NULL"}`);
  if (r) console.log(r.text.split("\n").slice(0, 8).join("\n"));
}
const normal = ["سلام", "معنی happy چیه؟", "فعل‌های عبارتی با get"];
for (const c of normal) {
  const r = smartAnswer(c);
  console.log(`\n### ${c} -> ${r ? r.text.slice(0, 40).replace(/\n/g, " ") : "NULL"}`);
}
