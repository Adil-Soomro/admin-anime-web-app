// app/(admin)/admin/reports/page.tsx
import { createClient } from "@/lib/supabase/client";
import ReportActions from "./ReportActions";

const TYPE_LABELS: Record<string, string> = {
  broken_link: "Broken Link",
  wrong_episode: "Wrong Episode",
  bad_quality: "Bad Quality",
  missing_episodes: "Missing Episodes",
  subtitle_issue: "Subtitle Issue",
  wrong_content: "Wrong Content",
  twixtor_issue: "Twixtor Issue",
  other: "Other",
};

const TYPE_COLORS: Record<string, string> = {
  broken_link: "text-red-400 bg-red-400/8 border-red-400/20",
  wrong_episode: "text-yellow-400 bg-yellow-400/8 border-yellow-400/20",
  bad_quality: "text-purple-400 bg-purple-400/8 border-purple-400/20",
  missing_episodes: "text-blue-400 bg-blue-400/8 border-blue-400/20",
  subtitle_issue: "text-green-400 bg-green-400/8 border-green-400/20",
  wrong_content: "text-orange-400 bg-orange-400/8 border-orange-400/20",
  twixtor_issue: "text-pink-400 bg-pink-400/8 border-pink-400/20",
  other: "text-white/40 bg-white/5 border-white/10",
};

export default async function AdminReportsPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const supabase = await createClient();
  const status = searchParams.status || "all";

  let query = supabase
    .from("reports")
    .select("*")
    .order("created_at", { ascending: false });
  if (status !== "all") query = query.eq("status", status);
  const { data: reports } = await query;

  const counts = await Promise.all([
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .eq("status", "open"),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .eq("status", "in_progress"),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .eq("status", "resolved"),
  ]);

  const tabs = [
    { v: "all", l: "All" },
    {
      v: "open",
      l: "Open",
      count: counts[0].count || 0,
      color: "text-red-400",
    },
    {
      v: "in_progress",
      l: "In Progress",
      count: counts[1].count || 0,
      color: "text-yellow-400",
    },
    {
      v: "resolved",
      l: "Resolved",
      count: counts[2].count || 0,
      color: "text-green-400",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white mb-0.5">Issue Reports</h1>
        <p className="text-sm text-white/35">
          Track and resolve user-reported issues.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((t) => (
          <a
            key={t.v}
            href={`/admin/reports${t.v !== "all" ? `?status=${t.v}` : ""}`}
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

      <div className="flex flex-col gap-3">
        {!reports || reports.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-white/8 rounded-2xl">
            <p className="text-sm text-white/25">No reports found.</p>
          </div>
        ) : (
          reports.map((r: any) => (
            <div
              key={r.id}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  {/* Type + Anime */}
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${TYPE_COLORS[r.type] || TYPE_COLORS.other}`}
                    >
                      {TYPE_LABELS[r.type] || r.type}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {r.anime}
                    </span>
                    {r.episode && (
                      <span className="text-xs text-white/35">
                        · Ep {r.episode}
                      </span>
                    )}
                    {r.quality && (
                      <span className="text-xs text-white/35">
                        · {r.quality}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <p className="text-sm text-white/50 leading-relaxed mb-2">
                    {r.details}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-[11px] text-white/25 flex-wrap">
                    {r.contact && (
                      <span>
                        Contact:{" "}
                        <span className="text-white/40">{r.contact}</span>
                      </span>
                    )}
                    {r.url && (
                      <a
                        href={r.url}
                        target="_blank"
                        className="text-[#FF3D00] hover:underline truncate max-w-[200px]"
                      >
                        {r.url}
                      </a>
                    )}
                    <span>
                      {new Date(r.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Status + actions */}
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${
                      r.status === "open"
                        ? "bg-red-400/8 text-red-400 border-red-400/20"
                        : r.status === "in_progress"
                          ? "bg-yellow-400/8 text-yellow-400 border-yellow-400/20"
                          : "bg-green-400/8 text-green-400 border-green-400/20"
                    }`}
                  >
                    {r.status.replace("_", " ")}
                  </span>
                  <ReportActions id={r.id} current={r.status} />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
