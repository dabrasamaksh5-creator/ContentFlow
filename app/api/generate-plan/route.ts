// app/api/generate-plan/route.ts
import { NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY;

export async function POST(req: Request) {
  if (!GROQ_API_KEY) {
    return NextResponse.json(
      { error: "Missing GROQ_API_KEY on server" },
      { status: 500 }
    );
  }

  const body = await req.json();
  const { niche, otherNiche, audience, tone, interestLevel } = body;

  const desc = otherNiche || niche || "your niche";

  const prompt = `
You are a content strategist for Instagram Reels, Instagram posts and YouTube Shorts.

Generate a clear, practical 3-day content plan for:
- Niche: ${desc}
- Target audience: ${audience || "not specified"}
- Tone: ${tone}
- Audience stage: ${interestLevel} (new, growing, or established)

Overall rules:
- Focus mainly on Instagram Reels and YouTube Shorts.
- Sometimes suggest a supporting feed post or Story when it makes sense.
- Output plain text only (no markdown).
- Use simple, casual language that feels native to social media.
- Avoid sounding corporate or like a long blog article.
- Use 2–4 relevant emojis per day to make it feel fun and scroll-stopping. Mix them into titles, hooks and CTAs.

Format your answer exactly like this:

Day 1 – [short, catchy title with 1 emoji]
• Reel/Short idea: 1–2 short lines on what to record (angles, b-roll, or hook). Add 1 emoji at the end.
• Caption idea: 1 hook line + 1 value line, with 1–2 emojis mixed in.
• CTA: 1 clear action (Save / Comment a keyword / Share / DM), with 1 emoji.

Day 2 – [short, catchy title with 1 emoji]
• Reel/Short idea: ...
• Caption idea: ...
• CTA: ...

Day 3 – [short, catchy title with 1 emoji]
• Reel/Short idea: ...
• Caption idea: ...
• CTA: ...

Make every bullet very short and punchy, like a content calendar for a busy creator. Always tailor the ideas and emojis to the specific niche, audience and tone.
`;

  try {
    const groqRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", // adjust if Groq docs use a different name
          messages: [
            {
              role: "system",
              content: "You are a helpful content planning assistant.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.85,
          max_tokens: 600,
        }),
      }
    );

    if (!groqRes.ok) {
      const errorText = await groqRes.text();
      return NextResponse.json(
        { error: "Groq API error", details: errorText },
        { status: 500 }
      );
    }

    const data = await groqRes.json();

    const content =
      data.choices?.[0]?.message?.content?.trim() ||
      "Sorry, I could not generate a plan right now.";

    return NextResponse.json({ plan: content });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Request failed", details: String(err) },
      { status: 500 }
    );
  }
}