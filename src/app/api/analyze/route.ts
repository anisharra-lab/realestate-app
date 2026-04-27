import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import OpenAI from "openai";

export const runtime = "nodejs";

type Finding = {
  clause: string;
  risk: "high" | "medium" | "low";
  plainEnglish: string;
};

const DEMO_FINDINGS: Finding[] = [
  {
    clause: "Forfeiture of full deposit on cancellation",
    risk: "high",
    plainEnglish:
      "If you back out for any reason, you lose 100% of your deposit. Most fair contracts only forfeit a small portion.",
  },
  {
    clause: "Seller may delay possession by up to 18 months",
    risk: "high",
    plainEnglish:
      "The seller can hand over the property a year and a half late without penalty. You'd still have to pay rent elsewhere.",
  },
  {
    clause: "Maintenance charges revisable at sole discretion of builder",
    risk: "medium",
    plainEnglish:
      "The builder can raise your monthly maintenance fees whenever they want, by however much they want.",
  },
  {
    clause: "Disputes resolved only in builder's home jurisdiction",
    risk: "medium",
    plainEnglish:
      "If you ever have to sue, you must do it in the builder's chosen city — even if you live elsewhere.",
  },
  {
    clause: "Standard 30-day notice for buyer inspection",
    risk: "low",
    plainEnglish:
      "You get 30 days to inspect after possession. This is standard and reasonable.",
  },
];

function demoFallback(reason: string) {
  return NextResponse.json({ findings: DEMO_FINDINGS, demo: true, reason });
}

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
      return demoFallback(`PDF parse failed: ${message}`);
    }

    if (!pdfText) {
      return demoFallback("No text found in this PDF (possibly a scanned image).");
    }

    const truncated = pdfText.slice(0, 12000);

    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    if (!apiKey) {
      return demoFallback("Missing OPENAI_API_KEY on server.");
    }

    try {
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
        return demoFallback("Model returned an unreadable response.");
      }
      return NextResponse.json({ findings, demo: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "AI call failed";
      return demoFallback(`AI call failed: ${message}`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return demoFallback(`Unexpected error: ${message}`);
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
