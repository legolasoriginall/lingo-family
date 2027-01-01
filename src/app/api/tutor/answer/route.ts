import { NextResponse } from "next/server";
import { smartAnswer } from "@/lib/tutor-smart";
import { answerQuery, type TutorOpts } from "@/lib/tutor";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { text?: unknown; opts?: TutorOpts };
    const text = typeof body.text === "string" ? body.text : "";
    const opts = body.opts && typeof body.opts === "object" ? body.opts : {};
    let r = smartAnswer(text, opts);
    if (!r || r.noMatch) r = answerQuery(text, opts);
    return NextResponse.json({ reply: r });
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
