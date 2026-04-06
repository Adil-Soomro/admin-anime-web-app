// app/(admin)/admin/reports/ReportActions.tsx
"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ReportActions({
  id,
  current,
}: {
  id: string;
  current: string;
}) {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const update = async (status: string) => {
    setLoading(status);
    const supabase = createClient();
    await supabase.from("reports").update({ status }).eq("id", id);
    router.refresh();
    setLoading(null);
  };

  return (
    <div className="flex items-center gap-1.5">
      {current !== "in_progress" && current !== "resolved" && (
        <button
          onClick={() => update("in_progress")}
          disabled={!!loading}
          className="text-[10px] font-black px-2.5 py-1.5 rounded-lg bg-yellow-400/8 text-yellow-400 border border-yellow-400/15 hover:bg-yellow-400/15 transition-all disabled:opacity-50"
        >
          {loading === "in_progress" ? "..." : "Working"}
        </button>
      )}
      {current !== "resolved" && (
        <button
          onClick={() => update("resolved")}
          disabled={!!loading}
          className="text-[10px] font-black px-2.5 py-1.5 rounded-lg bg-green-400/8 text-green-400 border border-green-400/15 hover:bg-green-400/15 transition-all disabled:opacity-50"
        >
          {loading === "resolved" ? "..." : "✓ Resolve"}
        </button>
      )}
      {current !== "open" && (
        <button
          onClick={() => update("open")}
          disabled={!!loading}
          className="text-[10px] font-black px-2.5 py-1.5 rounded-lg bg-white/5 text-white/30 border border-white/10 hover:bg-white/8 hover:text-white transition-all disabled:opacity-50"
        >
          {loading === "open" ? "..." : "Reopen"}
        </button>
      )}
    </div>
  );
}
