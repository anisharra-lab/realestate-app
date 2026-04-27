import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import OpenAI from "openai";

export const runtime = "nodejs";

type Finding = {
  clause: string;
  risk: "high" | "medium" | "low";
  plainEnglish: string;
};

const SYSTEM_PROMPT = `You are a property-law expert helping first-time home buyers spot risky clauses in property agreements.

Read the agreement text the user provides. Identify the 3-7 most important clauses, especially risky ones. For each, return:
- "clause": a short title (max 12 words)
- "risk": one of "high", "medium", or "low"
- "plainEnglish": a 1-2 sentence explanation a non-lawyer can understand

Respond ONLY with a JSON object of the form: {"findings": [...]}.`;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);

    let pdfText = "";
    try {
      const pdf = await getDocumentProxy(bytes);
      const result = await extractText(pdf, { mergePages: true });
      pdfText = (Array.isArray(result.text) ? result.text.join("\n") : result.text).trim();
    } catch (err) {
      const message = err instanceof Error ? err.message : "PDF parse failed";
      return NextResponse.json(
        { error: `Could not read this PDF (${message}). Try a different file.` },
        { status: 400 }
      );
    }

    if (!pdfText) {
      return NextResponse.json(
        { error: "No text found in this PDF. Is it a scanned image?" },
        { status: 400 }
      );
    }

    const truncated = pdfText.slice(0, 12000);

    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    if (!apiKey) {
      return NextResponse.json({ error: "Server is missing OPENAI_API_KEY" }, { status: 500 });
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model,
      response_format: { type: "json_object" },
      temperature: 0.2,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Agreement text:\n\n${truncated}` },
      ],
    });

    const content = completion.choices[0]?.message?.content ?? "";

    const findings = parseFindings(content);
    if (!findings) {
      return NextResponse.json(
        { error: "Model returned an unreadable response. Try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ findings });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function parseFindings(raw: string): Finding[] | null {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.findings)) return parsed.findings as Finding[];
    if (Array.isArray(parsed)) return parsed as Finding[];
    return null;
  } catch {
    return null;
  }
}
