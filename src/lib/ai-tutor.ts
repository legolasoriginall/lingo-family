export const AI_FALLBACK_ENABLED_KEY = "lf_ai_fallback_enabled";

/** Whether the user has explicitly enabled the external AI fallback (opt-in). */
export function isAiFallbackDisabled(): boolean {
  try {
    // Opt-in: disabled unless the user explicitly turned it on.
    if (localStorage.getItem(AI_FALLBACK_ENABLED_KEY) === "1") return false;
    return true;
  } catch { return true; }
}

export function setAiFallbackDisabled(value: boolean): void {
  try {
    if (value) localStorage.removeItem(AI_FALLBACK_ENABLED_KEY);
    else localStorage.setItem(AI_FALLBACK_ENABLED_KEY, "1");
  } catch { /* ignore */ }
}

export type AiHistoryMsg = { role: "user" | "tutor"; text: string };

/** پاسخ هوش مصنوعی برای سؤالاتی که معلم قاعده‌ای جواب ندارد. */
const AI_ENDPOINTS = [
  "https://api.apiaifree.com/v1/chat/completions",
];

async function fetchWithTimeout(url: string, body: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function aiTutorAnswer(question: string, history: AiHistoryMsg[] = [], cefr?: string): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (isAiFallbackDisabled()) return null;
  if (!navigator.onLine) return null;
  const levelNote = cefr ? ` The learner's CEFR level is ${cefr}; match vocabulary and grammar to that level.` : "";
  const messages: { role: string; content: string }[] = [
    {
      role: "system",
      content:
        "You are 'استاد هوهو', a warm, expert English tutor for Persian speakers (children and adults)." +
        " Always answer in Persian (فارسی), concise (max 6 sentences), friendly and encouraging." +
        " Include English examples with Persian translation when useful; mark English with plain text." +
        " For word questions give: meaning, pronunciation (IPA if known), one example sentence." +
        " For grammar questions give: a simple rule, one formula, two examples." +
        " Never invent facts; if unsure, say so honestly and suggest a relevant app section" +
        " (like /grammar, /tenses, /phrasal-verbs, /dictionary, /tips)." + levelNote,
    },
  ];
  for (const m of history.slice(-6)) {
    const content = m.text.slice(0, 400);
    if (!content.trim()) continue;
    messages.push({ role: m.role === "user" ? "user" : "assistant", content });
  }
  messages.push({ role: "user", content: question });
  const body = JSON.stringify({
    model: "free",
    messages,
    temperature: 0.5,
    max_tokens: 400,
  });
  const delays = [0, 500, 1500];
  for (let attempt = 0; attempt < delays.length; attempt++) {
    if (delays[attempt] > 0) await new Promise((r) => setTimeout(r, delays[attempt]));
    for (const url of AI_ENDPOINTS) {
      try {
        const res = await fetchWithTimeout(url, body, 10000);
        if (!res.ok) continue;
        const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
        const content = data?.choices?.[0]?.message?.content;
        if (typeof content === "string" && content.trim()) return content.trim();
      } catch {
        // try next endpoint / attempt
      }
    }
  }
  return null;
}
