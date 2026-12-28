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

export async function aiTutorAnswer(question: string): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (isAiFallbackDisabled()) return null;
  if (!navigator.onLine) return null;
  const body = JSON.stringify({
    model: "free",
    messages: [
      {
        role: "system",
        content:
          "You are 'استاد هوهو', a friendly English tutor for Persian speakers. Answer in Persian, concise (max 6 sentences). Include English examples when useful. Do not invent facts. If unsure, say you don't know and suggest searching in the app.",
      },
      { role: "user", content: question },
    ],
    temperature: 0.6,
    max_tokens: 300,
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
