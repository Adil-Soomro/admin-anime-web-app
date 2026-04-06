// app/(admin)/admin/requests/RequestActions.tsx
"use client";
import { useState } from "react";
import { createServerClient } from "@/lib/supabase/server";
import { useRouter } from "next/navigation";

export default function RequestActions({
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
    const supabase = createServerClient();
    await supabase.from("requests").update({ status }).eq("id", id);
    router.refresh();
    setLoading(null);
  };

  return (
    <div className="flex items-center justify-end gap-1.5">
      {current !== "fulfilled" && (
        <button
          onClick={() => update("fulfilled")}
          disabled={!!loading}
          className="text-[10px] font-black px-2.5 py-1.5 rounded-lg bg-green-400/8 text-green-400 border border-green-400/15 hover:bg-green-400/15 transition-all disabled:opacity-50"
        >
          {loading === "fulfilled" ? "..." : "✓ Fulfill"}
        </button>
      )}
      {current !== "rejected" && (
        <button
          onClick={() => update("rejected")}
          disabled={!!loading}
          className="text-[10px] font-black px-2.5 py-1.5 rounded-lg bg-red-400/8 text-red-400 border border-red-400/15 hover:bg-red-400/15 transition-all disabled:opacity-50"
        >
          {loading === "rejected" ? "..." : "✗ Reject"}
        </button>
      )}
      {current !== "pending" && (
        <button
          onClick={() => update("pending")}
          disabled={!!loading}
          className="text-[10px] font-black px-2.5 py-1.5 rounded-lg bg-white/5 text-white/30 border border-white/10 hover:bg-white/8 hover:text-white transition-all disabled:opacity-50"
        >
          {loading === "pending" ? "..." : "Reset"}
        </button>
      )}
    </div>
  );
}
