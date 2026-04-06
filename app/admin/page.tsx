// app/(admin)/admin/page.tsx — Dashboard Overview
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

async function getStats() {
  const supabase = await createClient();
  const [
    { count: totalAnime },
    { count: publishedAnime },
    { count: totalEpisodes },
    { count: totalTwixtors },
    { count: pendingRequests },
    { count: openReports },
    { data: recentAnime },
    { data: recentRequests },
    { data: recentReports },
  ] = await Promise.all([
    supabase.from("anime").select("*", { count: "exact", head: true }),
    supabase
      .from("anime")
      .select("*", { count: "exact", head: true })
      .eq("is_published", true),
    supabase.from("episodes").select("*", { count: "exact", head: true }),
    supabase
      .from("twixtors")
      .select("*", { count: "exact", head: true })
      .eq("is_published", true),
    supabase
      .from("requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .eq("status", "open"),
    supabase
      .from("anime")
      .select("id,title,slug,cover_url,status,is_published,created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("requests")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(4),
    supabase
      .from("reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(4),
  ]);
  return {
    totalAnime: totalAnime || 0,
    publishedAnime: publishedAnime || 0,
    totalEpisodes: totalEpisodes || 0,
    totalTwixtors: totalTwixtors || 0,
    pendingRequests: pendingRequests || 0,
    openReports: openReports || 0,
    recentAnime: recentAnime || [],
    recentRequests: recentRequests || [],
    recentReports: recentReports || [],
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const STAT_CARDS = [
    {
      label: "Total Anime",
      value: stats.totalAnime,
      sub: `${stats.publishedAnime} published`,
      color: "#FF3D00",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8m-4-4v4" />
        </svg>
      ),
      href: "/admin/anime",
    },
    {
      label: "Total Episodes",
      value: stats.totalEpisodes,
      sub: "across all anime",
      color: "#3B82F6",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      ),
      href: "/admin/episodes",
    },
    {
      label: "Twixtors",
      value: stats.totalTwixtors,
      sub: "published clips",
      color: "#EC4899",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" />
        </svg>
      ),
      href: "/admin/twixtors",
    },
    {
      label: "Pending Requests",
      value: stats.pendingRequests,
      sub: "awaiting upload",
      color: "#F59E0B",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      href: "/admin/requests",
    },
    {
      label: "Open Reports",
      value: stats.openReports,
      sub: "need attention",
      color: "#EF4444",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      href: "/admin/reports",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white mb-1">
          Dashboard
        </h1>
        <p className="text-sm text-white/35">
          Welcome back. Here's what's happening on AniDrop.
        </p>
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Link
          href="/admin/anime/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#FF3D00] text-white font-bold text-sm rounded-xl hover:bg-[#FF5722] transition-all hover:scale-105 active:scale-95"
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Anime
        </Link>
        <Link
          href="/admin/twixtors/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-white/5 text-white/60 font-bold text-sm rounded-xl border border-white/10 hover:bg-white/8 hover:text-white transition-all"
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Twixtor
        </Link>
        <Link
          href="/admin/requests"
          className="flex items-center gap-2 px-4 py-2.5 bg-white/5 text-white/60 font-bold text-sm rounded-xl border border-white/10 hover:bg-white/8 hover:text-white transition-all"
        >
          View Requests
          {stats.pendingRequests > 0 && (
            <span className="ml-0.5 px-1.5 py-0.5 bg-[#F59E0B] text-black text-[10px] font-black rounded-full">
              {stats.pendingRequests}
            </span>
          )}
        </Link>
        <Link
          href="/admin/reports"
          className="flex items-center gap-2 px-4 py-2.5 bg-white/5 text-white/60 font-bold text-sm rounded-xl border border-white/10 hover:bg-white/8 hover:text-white transition-all"
        >
          View Reports
          {stats.openReports > 0 && (
            <span className="ml-0.5 px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-black rounded-full">
              {stats.openReports}
            </span>
          )}
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
        {STAT_CARDS.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/5"
                style={{ background: `${card.color}14`, color: card.color }}
              >
                {card.icon}
              </div>
              <svg
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="text-white/10 group-hover:text-white/30 mt-1 transition-colors"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </div>
            <div className="text-2xl font-black text-white mb-0.5">
              {card.value}
            </div>
            <div className="text-xs font-bold text-white/50 mb-0.5">
              {card.label}
            </div>
            <div className="text-[10px] text-white/25">{card.sub}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent anime */}
        <div className="lg:col-span-1 bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h2 className="text-sm font-black text-white">Recent Anime</h2>
            <Link
              href="/admin/anime"
              className="text-xs text-[#FF3D00] hover:underline font-semibold"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {stats.recentAnime.length === 0 ? (
              <p className="px-5 py-8 text-sm text-center text-white/25">
                No anime yet
              </p>
            ) : (
              stats.recentAnime.map((a: any) => (
                <div
                  key={a.id}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="w-9 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-white/5 bg-white/5">
                    {a.cover_url && (
                      <img
                        src={a.cover_url}
                        alt={a.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">
                      {a.title}
                    </p>
                    <span
                      className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        a.is_published
                          ? "text-green-400 bg-green-400/10"
                          : "text-yellow-400 bg-yellow-400/10"
                      }`}
                    >
                      {a.is_published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <Link
                    href={`/admin/anime/${a.id}/edit`}
                    className="text-white/20 hover:text-white transition-colors flex-shrink-0"
                  >
                    <svg
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </Link>
                </div>
              ))
            )}
          </div>
          <div className="px-5 py-3 border-t border-white/5">
            <Link
              href="/admin/anime/new"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-xl border border-dashed border-white/10 text-xs font-bold text-white/25 hover:border-[#FF3D00]/40 hover:text-[#FF3D00] transition-all"
            >
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add New Anime
            </Link>
          </div>
        </div>

        {/* Recent requests */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h2 className="text-sm font-black text-white">Anime Requests</h2>
            <Link
              href="/admin/requests"
              className="text-xs text-[#FF3D00] hover:underline font-semibold"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {stats.recentRequests.length === 0 ? (
              <p className="px-5 py-8 text-sm text-center text-white/25">
                No requests yet
              </p>
            ) : (
              stats.recentRequests.map((r: any) => (
                <div
                  key={r.id}
                  className="px-5 py-3 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-sm font-bold text-white truncate">
                      {r.title}
                    </p>
                    <span
                      className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full flex-shrink-0 ${
                        r.status === "pending"
                          ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"
                          : r.status === "fulfilled"
                            ? "bg-green-400/10 text-green-400 border border-green-400/20"
                            : "bg-red-400/10 text-red-400 border border-red-400/20"
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/25">
                    {r.genre || "—"} · {r.year || "—"}
                  </p>
                </div>
              ))
            )}
          </div>
          <div className="px-5 py-3 border-t border-white/5">
            <Link
              href="/admin/requests"
              className="flex items-center justify-center w-full py-2 rounded-xl text-xs font-bold text-white/25 hover:text-[#FF3D00] transition-colors"
            >
              Manage all requests →
            </Link>
          </div>
        </div>

        {/* Recent reports */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h2 className="text-sm font-black text-white">Issue Reports</h2>
            <Link
              href="/admin/reports"
              className="text-xs text-[#FF3D00] hover:underline font-semibold"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {stats.recentReports.length === 0 ? (
              <p className="px-5 py-8 text-sm text-center text-white/25">
                No reports yet
              </p>
            ) : (
              stats.recentReports.map((r: any) => (
                <div
                  key={r.id}
                  className="px-5 py-3 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-sm font-bold text-white truncate">
                      {r.anime}
                    </p>
                    <span
                      className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full flex-shrink-0 border ${
                        r.status === "open"
                          ? "bg-red-400/10 text-red-400 border-red-400/20"
                          : r.status === "in_progress"
                            ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/20"
                            : "bg-green-400/10 text-green-400 border-green-400/20"
                      }`}
                    >
                      {r.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/25 capitalize">
                    {r.type.replace(/_/g, " ")}{" "}
                    {r.episode ? `· Ep ${r.episode}` : ""}
                  </p>
                </div>
              ))
            )}
          </div>
          <div className="px-5 py-3 border-t border-white/5">
            <Link
              href="/admin/reports"
              className="flex items-center justify-center w-full py-2 rounded-xl text-xs font-bold text-white/25 hover:text-[#FF3D00] transition-colors"
            >
              Manage all reports →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
