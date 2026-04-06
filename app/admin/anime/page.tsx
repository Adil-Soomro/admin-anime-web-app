// app/(admin)/admin/anime/page.tsx
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default async function AdminAnimePage({
  searchParam,
}: {
  searchParam: { q?: string; status?: string; page?: string };
}) {
  const searchParams = await searchParam;
  const supabase = await createClient();
  const q = searchParams?.q || "";
  const status = searchParams?.status || "all";
  const page = Number(searchParams?.page || "1");
  const PER = 15;

  let query = supabase
    .from("anime")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });
  if (q) query = query.ilike("title", `%${q}%`);
  if (status !== "all")
    query = query.eq("is_published", status === "published");
  query = query.range((page - 1) * PER, page * PER - 1);

  const { data: anime, count } = await query;
  const total = count || 0;
  const totalPages = Math.ceil(total / PER);

  const buildHref = (o: Record<string, string>) => {
    const p = new URLSearchParams({ q, status, page: String(page), ...o });
    if (!p.get("q")) p.delete("q");
    if (p.get("status") === "all") p.delete("status");
    if (p.get("page") === "1") p.delete("page");
    const s = p.toString();
    return `/anime${s ? `?${s}` : ""}`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-white mb-0.5">Anime</h1>
          <p className="text-sm text-white/35">{total} total entries</p>
        </div>
        <Link
          href="/admin/anime/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#FF3D00] text-white font-bold text-sm rounded-xl hover:bg-[#FF5722] transition-all hover:scale-105"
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
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <form className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 focus-within:border-[#FF3D00]/40 transition-colors">
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="text-white/30"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              name="q"
              defaultValue={q}
              placeholder="Search anime..."
              className="flex-1 bg-transparent text-sm text-white placeholder-white/20 outline-none"
            />
          </div>
        </form>
        <div className="flex gap-2">
          {[
            { v: "all", l: "All" },
            { v: "published", l: "Published" },
            { v: "draft", l: "Drafts" },
          ].map((s) => (
            <Link
              key={s.v}
              href={buildHref({ status: s.v, page: "1" })}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all ${
                status === s.v
                  ? "bg-white/8 border-white/20 text-white"
                  : "border-white/8 text-white/35 hover:border-white/20 hover:text-white"
              }`}
            >
              {s.l}
            </Link>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Anime
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden md:table-cell">
                  Genre
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden lg:table-cell">
                  Episodes
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Status
                </th>
                <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Featured
                </th>
                <th className="text-right px-5 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {!anime || anime.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-white/25"
                  >
                    No anime found.{" "}
                    <Link
                      href="/admin/anime/new"
                      className="text-[#FF3D00] hover:underline"
                    >
                      Add the first one →
                    </Link>
                  </td>
                </tr>
              ) : (
                anime.map((a: any) => (
                  <tr
                    key={a.id}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-11 rounded-lg overflow-hidden flex-shrink-0 border border-white/5 bg-white/5">
                          {a.cover_url && (
                            <img
                              src={a.cover_url}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">
                            {a.title}
                          </p>
                          <p className="text-[11px] text-white/30">
                            {a.year} · {a.studio || "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {a.genre?.slice(0, 2).map((g: string) => (
                          <span
                            key={g}
                            className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-white/40 border border-white/5"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sm text-white/50">
                        {a.total_episodes}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-1 rounded-full border ${
                          a.is_published
                            ? "text-green-400 bg-green-400/8 border-green-400/20"
                            : "text-yellow-400 bg-yellow-400/8 border-yellow-400/20"
                        }`}
                      >
                        {a.is_published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {a.is_featured ? (
                        <span className="text-[10px] font-black text-[#FF3D00] bg-[#FF3D00]/10 border border-[#FF3D00]/20 px-2 py-1 rounded-full uppercase">
                          ★ Featured
                        </span>
                      ) : (
                        <span className="text-[10px] text-white/20">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/anime/${a.slug}`}
                          target="_blank"
                          className="text-white/20 hover:text-white transition-colors"
                          title="View on site"
                        >
                          <svg
                            width="13"
                            height="13"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/episodes?anime=${a.id}`}
                          className="text-white/20 hover:text-[#3B82F6] transition-colors"
                          title="Manage episodes"
                        >
                          <svg
                            width="13"
                            height="13"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 18V5l12-2v13" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="16" r="3" />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/anime/${a.id}/edit`}
                          className="text-white/20 hover:text-white transition-colors"
                          title="Edit"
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
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-white/5">
            <p className="text-xs text-white/25">
              Showing {(page - 1) * PER + 1}–{Math.min(page * PER, total)} of{" "}
              {total}
            </p>
            <div className="flex gap-2">
              {page > 1 && (
                <Link
                  href={buildHref({ page: String(page - 1) })}
                  className="px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white/40 hover:text-white hover:border-white/25 transition-all"
                >
                  ← Prev
                </Link>
              )}
              {page < totalPages && (
                <Link
                  href={buildHref({ page: String(page + 1) })}
                  className="px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white/40 hover:text-white hover:border-white/25 transition-all"
                >
                  Next →
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
