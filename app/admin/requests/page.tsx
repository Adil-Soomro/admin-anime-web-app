// app/(admin)/admin/requests/page.tsx
import { createServerClient } from "@/lib/supabase/server";
import RequestActions from "./RequestActions";

export default async function AdminRequestsPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const supabase = await createServerClient();
  const status = searchParams.status || "all";

  let query = supabase
    .from("requests")
    .select("*")
    .order("created_at", { ascending: false });
  if (status !== "all") query = query.eq("status", status);
  const { data: requests } = await query;

  const counts = await Promise.all([
    supabase
      .from("requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "fulfilled"),
    supabase
      .from("requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "rejected"),
  ]);

  const tabs = [
    { v: "all", l: "All" },
    {
      v: "pending",
      l: "Pending",
      count: counts[0].count || 0,
      color: "text-yellow-400",
    },
    {
      v: "fulfilled",
      l: "Fulfilled",
      count: counts[1].count || 0,
      color: "text-green-400",
    },
    {
      v: "rejected",
      l: "Rejected",
      count: counts[2].count || 0,
      color: "text-red-400",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white mb-0.5">
          Anime Requests
        </h1>
        <p className="text-sm text-white/35">
          Manage user-submitted anime requests.
        </p>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((t) => (
          <a
            key={t.v}
            href={`/admin/requests${t.v !== "all" ? `?status=${t.v}` : ""}`}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
              status === t.v
                ? "bg-white/8 border-white/20 text-white"
                : "border-white/8 text-white/35 hover:border-white/20 hover:text-white"
            }`}
          >
            {t.l}
            {"count" in t && (t.count ?? 0) > 0 && (
              <span
                className={`text-[10px] font-black px-1.5 py-0.5 rounded-full bg-white/8 ${t.color}`}
              >
                {t.count}
              </span>
            )}
          </a>
        ))}
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
        {!requests || requests.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-sm text-white/25">No requests found.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Anime
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden md:table-cell">
                  Genre / Year
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden lg:table-cell">
                  Notes
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Status
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden md:table-cell">
                  Date
                </th>
                <th className="text-right px-5 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {requests.map((r: any) => (
                <tr
                  key={r.id}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-bold text-white">{r.title}</p>
                    {r.contact && (
                      <p className="text-[11px] text-white/30 mt-0.5">
                        {r.contact}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <p className="text-sm text-white/45">
                      {r.genre || "—"} · {r.year || "—"}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <p className="text-xs text-white/35 max-w-[200px] truncate">
                      {r.notes || "—"}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-1 rounded-full border ${
                        r.status === "pending"
                          ? "bg-yellow-400/8 text-yellow-400 border-yellow-400/20"
                          : r.status === "fulfilled"
                            ? "bg-green-400/8 text-green-400 border-green-400/20"
                            : "bg-red-400/8 text-red-400 border-red-400/20"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <p className="text-xs text-white/30">
                      {new Date(r.created_at).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="px-5 py-3.5">
                    <RequestActions id={r.id} current={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
