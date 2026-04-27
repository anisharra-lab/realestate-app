"use client";

import { useEffect, useState } from "react";
import { save, load } from "@/lib/storage";

export default function StorageStatus() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    save("__storage_test__", true);
    const ok = load<boolean>("__storage_test__", false);
    setReady(ok);
  }, []);

  if (!ready) return null;

  return (
    <div className="fixed bottom-4 right-4 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 shadow">
      ✓ Storage ready
    </div>
  );
}
