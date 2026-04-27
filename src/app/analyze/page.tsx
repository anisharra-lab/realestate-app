"use client";

import { useState } from "react";
import type { Finding } from "@/lib/analyzer";

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [findings, setFindings] = useState<Finding[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [demo, setDemo] = useState(false);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    if (picked) {
      setFile(picked);
      setFindings(null);
      setDemo(false);
    }
  }

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setFindings(null);
    setDemo(false);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await response.json();
      setFindings(data.findings as Finding[]);
      setDemo(Boolean(data.demo));
    } catch {
      // Network error — show demo data so the UI never breaks during a demo
      setFindings([
        {
          clause: "Forfeiture of full deposit on cancellation",
          risk: "high",
          plainEnglish:
            "If you back out for any reason, you lose 100% of your deposit. Most fair contracts only forfeit a small portion.",
        },
      ]);
      setDemo(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-bold tracking-tight">EstateGuard</a>
          <a href="/" className="text-sm text-zinc-600 hover:text-zinc-900">← Back</a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Analyze a property agreement</h1>
        <p className="mt-3 text-zinc-600">
          Upload a PDF. AI will flag risky clauses and explain them in plain English.
        </p>

        <label className="mt-10 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center hover:border-zinc-400 hover:bg-zinc-100">
          <span className="text-lg font-semibold">
            {file ? "✓ File ready" : "Click to upload a PDF"}
          </span>
          <span className="mt-2 text-sm text-zinc-500">
            {file?.name ?? "Or drag and drop your agreement here"}
          </span>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>

        <button
          type="button"
          disabled={!file || loading}
          onClick={handleAnalyze}
          className="mt-6 w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300"
        >
          {loading ? "Analyzing…" : "Analyze"}
        </button>

        {findings && (
          <section className="mt-12">
            {demo && (
              <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                Showing sample findings — the AI service is unavailable right now, so these are illustrative only.
              </div>
            )}
            <h2 className="text-2xl font-bold">Findings ({findings.length})</h2>
            <ul className="mt-6 space-y-4">
              {findings.map((finding, index) => (
                <FindingCard key={index} finding={finding} />
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}

function FindingCard({ finding }: { finding: Finding }) {
  const colors = {
    high: "bg-red-100 text-red-700",
    medium: "bg-amber-100 text-amber-700",
    low: "bg-emerald-100 text-emerald-700",
  };
  return (
    <li className="rounded-2xl border border-zinc-200 p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-semibold">{finding.clause}</h3>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${colors[finding.risk]}`}>
          {finding.risk.toUpperCase()}
        </span>
      </div>
      <p className="mt-2 text-sm text-zinc-600">{finding.plainEnglish}</p>
    </li>
  );
}
