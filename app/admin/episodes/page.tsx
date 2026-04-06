// app/(admin)/admin/episodes/page.tsx
"use client";
import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

interface Anime {
  id: string;
  title: string;
  slug: string;
  cover_url: string | null;
  total_episodes: number;
}
interface Episode {
  id: string;
  anime_id: string;
  episode_number: number;
  title: string | null;
  download_360p: string | null;
  download_480p: string | null;
  download_720p: string | null;
  download_1080p: string | null;
  download_4k: string | null;
  file_size: string | null;
}

const EMPTY_EP = {
  episode_number: "",
  title: "",
  download_360p: "",
  download_480p: "",
  download_720p: "",
  download_1080p: "",
  download_4k: "",
  file_size: "",
};

export default function AdminEpisodesPage() {
  const supabase = createClient();
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [selAnime, setSelAnime] = useState<Anime | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editEp, setEditEp] = useState<Episode | null>(null);
  const [form, setForm] = useState({ ...EMPTY_EP });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load all anime for the selector
  useEffect(() => {
    supabase
      .from("anime")
      .select("id,title,slug,cover_url,total_episodes")
      .order("title")
      .then(({ data }) => setAnimeList(data || []));
  }, []);

  // Load episodes when anime is selected
  const loadEpisodes = useCallback(async (animeId: string) => {
    const { data } = await supabase
      .from("episodes")
      .select("*")
      .eq("anime_id", animeId)
      .order("episode_number");
    setEpisodes(data || []);
  }, []);

  useEffect(() => {
    if (selAnime) loadEpisodes(selAnime.id);
  }, [selAnime, loadEpisodes]);

  const openAdd = () => {
    setEditEp(null);
    setForm({ ...EMPTY_EP });
    setShowForm(true);
    setError("");
  };
  const openEdit = (ep: Episode) => {
    setEditEp(ep);
    setForm({
      episode_number: String(ep.episode_number),
      title: ep.title || "",
      download_360p: ep.download_360p || "",
      download_480p: ep.download_480p || "",
      download_720p: ep.download_720p || "",
      download_1080p: ep.download_1080p || "",
      download_4k: ep.download_4k || "",
      file_size: ep.file_size || "",
    });
    setShowForm(true);
    setError("");
  };

  const handleSave = async () => {
    if (!selAnime || !form.episode_number) return;
    setSaving(true);
    setError("");
    setSuccess("");
    const payload = {
      anime_id: selAnime.id,
      episode_number: Number(form.episode_number),
      title: form.title || null,
      download_360p: form.download_360p || null,
      download_480p: form.download_480p || null,
      download_720p: form.download_720p || null,
      download_1080p: form.download_1080p || null,
      download_4k: form.download_4k || null,
      file_size: form.file_size || null,
    };
    const { error } = editEp
      ? await supabase.from("episodes").update(payload).eq("id", editEp.id)
      : await supabase.from("episodes").insert([payload]);
    if (error) {
      setError(error.message);
    } else {
      setSuccess(editEp ? "Episode updated!" : "Episode added!");
      setShowForm(false);
      loadEpisodes(selAnime.id);
    }
    setSaving(false);
  };

  const handleDelete = async (epId: string) => {
    if (!confirm("Delete this episode?")) return;
    setDeleting(epId);
    await supabase.from("episodes").delete().eq("id", epId);
    setEpisodes((p) => p.filter((e) => e.id !== epId));
    setDeleting(null);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white mb-0.5">Episodes</h1>
        <p className="text-sm text-white/35">
          Select an anime then manage its episodes and download links.
        </p>
      </div>

      {/* Anime selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-8">
        {animeList.map((a) => (
          <button
            key={a.id}
            onClick={() => {
              setSelAnime(a);
              setShowForm(false);
              setSuccess("");
            }}
            className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all text-left ${
              selAnime?.id === a.id
                ? "border-[#FF3D00]/50 bg-[#FF3D00]/8"
                : "border-white/5 bg-white/2 hover:border-white/12 hover:bg-white/4"
            }`}
          >
            <div className="w-full aspect-2/3 rounded-lg overflow-hidden border border-white/5 bg-white/5 flex-shrink-0">
              {a.cover_url && (
                <img
                  src={a.cover_url}
                  alt={a.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <p className="text-xs font-bold text-white text-center line-clamp-2 w-full">
              {a.title}
            </p>
            <span className="text-[10px] text-white/30">
              {a.total_episodes} eps
            </span>
          </button>
        ))}
      </div>

      {!selAnime && (
        <div className="flex flex-col items-center py-20 text-center border border-dashed border-white/8 rounded-2xl">
          <svg
            width="36"
            height="36"
            fill="none"
            stroke="rgba(255,255,255,.15)"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            className="mb-4"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
          <p className="text-sm text-white/25">
            Select an anime above to manage its episodes
          </p>
        </div>
      )}

      {selAnime && (
        <div>
          {/* Selected anime header */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-13 rounded-lg overflow-hidden border border-white/10">
                {selAnime.cover_url && (
                  <img
                    src={selAnime.cover_url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div>
                <h2 className="text-base font-black text-white">
                  {selAnime.title}
                </h2>
                <p className="text-xs text-white/35">
                  {episodes.length} episodes loaded
                </p>
              </div>
            </div>
            <button
              onClick={openAdd}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#FF3D00] text-white font-bold text-sm rounded-xl hover:bg-[#FF5722] transition-all"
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
              Add Episode
            </button>
          </div>

          {success && (
            <div className="flex items-center gap-2 px-4 py-3 mb-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {success}
            </div>
          )}

          {/* Add/Edit form */}
          {showForm && (
            <div className="bg-white/[0.02] border border-[#FF3D00]/20 rounded-2xl p-6 mb-6">
              <h3 className="text-sm font-black text-white mb-5">
                {editEp
                  ? `Edit Episode ${editEp.episode_number}`
                  : "Add New Episode"}
              </h3>
              {error && <p className="text-sm text-red-400 mb-4">{error}</p>}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="field-label">
                    Episode # <span className="text-[#FF3D00]">*</span>
                  </label>
                  <input
                    type="number"
                    value={form.episode_number}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, episode_number: e.target.value }))
                    }
                    placeholder="1"
                    className="field-input"
                  />
                </div>
                <div className="col-span-2">
                  <label className="field-label">Title</label>
                  <input
                    value={form.title}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="Episode title (optional)"
                    className="field-input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {[
                  { k: "download_360p", l: "360p URL" },
                  { k: "download_480p", l: "480p URL" },
                  { k: "download_720p", l: "720p URL" },
                  { k: "download_1080p", l: "1080p URL" },
                  { k: "download_4k", l: "4K URL" },
                  { k: "file_size", l: "File Size" },
                ].map(({ k, l }) => (
                  <div key={k}>
                    <label className="field-label">{l}</label>
                    <input
                      value={(form as any)[k]}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, [k]: e.target.value }))
                      }
                      placeholder={
                        k.startsWith("download")
                          ? "https://drive.google.com/..."
                          : "e.g. 850MB"
                      }
                      className="field-input text-sm font-mono"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 bg-white/5 text-white/50 font-semibold text-sm rounded-xl border border-white/10 hover:bg-white/8 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#FF3D00] text-white font-black text-sm rounded-xl hover:bg-[#FF5722] disabled:opacity-50 transition-all"
                >
                  {saving ? (
                    <>
                      <svg
                        className="animate-spin"
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="rgba(255,255,255,.3)"
                          strokeWidth="3"
                        />
                        <path
                          fill="white"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Saving...
                    </>
                  ) : editEp ? (
                    "Save Changes"
                  ) : (
                    "Add Episode"
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Episodes table */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
            {episodes.length === 0 ? (
              <div className="flex flex-col items-center py-16 text-center">
                <p className="text-sm text-white/25 mb-4">
                  No episodes yet for this anime.
                </p>
                <button
                  onClick={openAdd}
                  className="px-5 py-2.5 bg-[#FF3D00] text-white font-bold text-sm rounded-xl hover:bg-[#FF5722] transition-all"
                >
                  Add First Episode
                </button>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left px-5 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                      Ep #
                    </th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden md:table-cell">
                      Title
                    </th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                      Download Links
                    </th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em] hidden lg:table-cell">
                      Size
                    </th>
                    <th className="text-right px-5 py-3.5 text-[10px] font-black text-white/25 uppercase tracking-[0.15em]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {episodes.map((ep) => (
                    <tr
                      key={ep.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-5 py-3">
                        <span className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-sm font-black text-white/40">
                          {String(ep.episode_number).padStart(2, "0")}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-sm text-white/60">
                          {ep.title || (
                            <span className="text-white/20 italic">
                              No title
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5 flex-wrap">
                          {[
                            { q: "360p", v: ep.download_360p },
                            { q: "480p", v: ep.download_480p },
                            { q: "720p", v: ep.download_720p },
                            { q: "1080p", v: ep.download_1080p },
                            { q: "4K", v: ep.download_4k },
                          ].map(({ q, v }) =>
                            v ? (
                              <span
                                key={q}
                                className="text-[9px] px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 border border-green-400/20 font-bold"
                              >
                                {q}
                              </span>
                            ) : (
                              <span
                                key={q}
                                className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-white/20 border border-white/5 font-bold"
                              >
                                {q}
                              </span>
                            ),
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-xs text-white/40">
                          {ep.file_size || "—"}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(ep)}
                            className="text-white/20 hover:text-white transition-colors"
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
                          </button>
                          <button
                            onClick={() => handleDelete(ep.id)}
                            disabled={deleting === ep.id}
                            className="text-white/20 hover:text-red-400 transition-colors"
                          >
                            {deleting === ep.id ? (
                              <svg
                                className="animate-spin"
                                width="13"
                                height="13"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="rgba(255,255,255,.2)"
                                  strokeWidth="3"
                                />
                                <path
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                />
                              </svg>
                            ) : (
                              <svg
                                width="13"
                                height="13"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6M14 11v6" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
      <style>{`.field-label{display:block;font-size:10px;font-weight:800;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.15em;margin-bottom:6px}.field-input{width:100%;padding:10px 13px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#fff;font-family:inherit;font-size:13px;outline:none;transition:.2s}.field-input::placeholder{color:rgba(255,255,255,.2)}.field-input:focus{border-color:rgba(255,61,0,.5);background:rgba(255,255,255,.06)}`}</style>
    </div>
  );
}
