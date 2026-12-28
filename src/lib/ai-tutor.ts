/** پاسخ هوش مصنوعی برای سؤالاتی که معلم قاعده‌ای جواب ندارد. */
export async function aiTutorAnswer(question: string): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (!navigator.onLine) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch("https://api.apiaifree.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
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
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) return null;
    return content.trim();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
