"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

const MAX_BYTES = 3 * 1024 * 1024; // 3 MB cap — localStorage limit

type SavedAgreement = {
  name: string;
  dataUrl: string; // base64-encoded PDF
};

export default function AgreementPanel({ propertyId }: { propertyId: string }) {
  const { user } = useAuth();
  const storageKey = `eg_agreement_${propertyId}`;

  const [saved, setSaved] = useState<SavedAgreement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load any previously uploaded agreement for this property
  useEffect(() => {
    const raw = localStorage.getItem(storageKey);
    if (raw) setSaved(JSON.parse(raw) as SavedAgreement);
  }, [storageKey]);

  // Read the PDF file and save it to localStorage as a base64 string
  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are accepted.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("File is over 3 MB. Please use a smaller PDF.");
      return;
    }

    setError(null);
    setLoading(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const entry: SavedAgreement = { name: file.name, dataUrl };
      localStorage.setItem(storageKey, JSON.stringify(entry));
      setSaved(entry);
      setLoading(false);
    };
    reader.readAsDataURL(file); // converts the file to a base64 data URL
  }

  // Open the stored PDF in a new browser tab
  function openAgreement() {
    if (!saved) return;
    // Write an iframe into a blank tab — works in all browsers
    const tab = window.open("", "_blank");
    if (tab) {
      tab.document.write(
        `<html><body style="margin:0">
           <iframe src="${saved.dataUrl}" style="width:100%;height:100vh;border:none;"></iframe>
         </body></html>`
      );
    }
  }

  function removeAgreement() {
    localStorage.removeItem(storageKey);
    setSaved(null);
  }

  // Not logged in — nudge to sign in
  if (!user) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-zinc-300 p-5 text-center">
        <p className="text-sm text-zinc-500">
          <a href="/login" className="font-medium text-zinc-900 underline underline-offset-2">
            Sign in
          </a>{" "}
          to upload and view the property agreement.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-zinc-200 p-5">
      <h3 className="font-semibold text-zinc-800">Property Agreement</h3>

      {saved ? (
        /* ── Agreement already uploaded ── */
        <div className="mt-3">
          <p className="flex items-center gap-2 text-sm text-zinc-600">
            <span className="text-lg">📄</span>
            <span className="font-medium">{saved.name}</span>
          </p>

          <div className="mt-4 flex gap-3">
            <button
              onClick={openAgreement}
              className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
            >
              View Agreement
            </button>
            <button
              onClick={removeAgreement}
              className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-50 transition-colors"
            >
              Remove
            </button>
          </div>

          <p className="mt-3 text-xs text-zinc-400">
            Tip: click "Analyze Agreement (AI)" in the sidebar to flag risky clauses.
          </p>
        </div>
      ) : (
        /* ── No agreement yet — show upload prompt ── */
        <div className="mt-3">
          <p className="text-sm text-zinc-500">
            Upload the PDF agreement for this property to review or analyze it.
          </p>

          <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-zinc-300 px-5 py-4 hover:bg-zinc-50 transition-colors">
            <span className="text-2xl">📁</span>
            <div>
              <p className="text-sm font-medium text-zinc-800">
                {loading ? "Reading file…" : "Choose a PDF to upload"}
              </p>
              <p className="text-xs text-zinc-400">Max 3 MB</p>
            </div>
            {/* Hidden file input — the label triggers it on click */}
            <input
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={handleUpload}
              disabled={loading}
            />
          </label>

          {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
        </div>
      )}
    </div>
  );
}
