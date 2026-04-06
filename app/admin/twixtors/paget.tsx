// app/(admin)/admin/twixtors/page.tsx
"use client";
import { useState, useEffect } from "react";
// import { createServerClient } from "@/lib/supabase/server";

interface Twixtor {
  id: string;
  title: string;
  anime: string;
  anime_slug: string | null;
  character: string | null;
  duration: string | null;
  fps: string | null;
  resolution: string | null;
  tags: string[];
  thumbnail_url: string | null;
  dl_no_bg: string | null;
  dl_with_bg: string | null;
  dl_720p: string | null;
  dl_4k: string | null;
  file_size: string | null;
  is_new: boolean;
  is_trending: boolean;
  is_published: boolean;
}

const EMPTY: Partial<Twixtor> = {
  title: "",
  anime: "",
  anime_slug: "",
  character: "",
  duration: "",
  fps: "120fps",
  resolution: "1080p",
  tags: [],
  thumbnail_url: "",
  dl_no_bg: "",
  dl_with_bg: "",
  dl_720p: "",
  dl_4k: "",
  file_size: "",
  is_new: false,
  is_trending: false,
  is_published: false,
};

export default function AdminTwixtorsPage() {
  // const supabase = createServerClient();
  const [items, setItems] = useState<Twixtor[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Twixtor | null>(null);
  const [form, setForm] = useState<any>({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [tagsInput, setTagsInput] = useState("");

  const load = async () => {
    // const { data } = await supabase
    //   .from("twixtors")
    //   .select("*")
    //   .order("created_at", { ascending: false });
    // setItems(data || []);
    console.log("LOAD DATA FROM DB")
  };
  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm({ ...EMPTY, tags: [] });
    setTagsInput("");
    setShowForm(true);
    setError("");
  };
  const openEdit = (t: Twixtor) => {
    setEditItem(t);
    setForm({ ...t });
    setTagsInput(t.tags?.join(", ") || "");
    setShowForm(true);
    setError("");
  };

  const handleSave = async () => {
    if (!form.title || !form.anime) {
      setError("Title and Anime are required.");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");
    const payload = {
      ...form,
      tags: tagsInput
        .split(",")
        .map((t: string) => t.trim())
        .filter(Boolean),
    };
    // const { error } = editItem
    //   ? await supabase.from("twixtors").update(payload).eq("id", editItem.id)
    //   : await supabase.from("twixtors").insert([payload]);
    // if (error) {
    //   setError(error.message);
    //   setSaving(false);
    //   return;
    // }
    setSuccess(editItem ? "Twixtor updated!" : "Twixtor added!");
    setShowForm(false);
    load();
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this twixtor?")) return;
    // await supabase.from("twixtors").delete().eq("id", id);
    load();
  };

  const toggleField = async (id: string, field: string, val: boolean) => {
    // await supabase
    //   .from("twixtors")
    //   .update({ [field]: val })
    //   .eq("id", id);
    // setItems((p) => p.map((t) => (t.id === id ? { ...t, [field]: val } : t)));
  };

  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-white mb-0.5">Twixtors</h1>
          <p className="text-sm text-white/35">{items.length} clips</p>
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
          Add Twixtor
        </button>
      </div>

      {success && (
        <div className="flex items-center gap-2 px-4 py-3 mb-5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold">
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

      {/* Form */}
      {showForm && (
        <div className="bg-white/[0.02] border border-[#FF3D00]/20 rounded-2xl p-6 mb-6">
          <h3 className="text-sm font-black text-white mb-5">
            {editItem ? "Edit Twixtor" : "Add New Twixtor"}
          </h3>
          {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="field-label">Title *</label>
              <input
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Water Breathing — Tenth Form"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Anime *</label>
              <input
                value={form.anime}
                onChange={(e) => set("anime", e.target.value)}
                placeholder="Demon Slayer"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Anime Slug</label>
              <input
                value={form.anime_slug}
                onChange={(e) => set("anime_slug", e.target.value)}
                placeholder="demon-slayer"
                className="field-input font-mono text-sm"
              />
            </div>
            <div>
              <label className="field-label">Character</label>
              <input
                value={form.character}
                onChange={(e) => set("character", e.target.value)}
                placeholder="Tanjiro Kamado"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Duration</label>
              <input
                value={form.duration}
                onChange={(e) => set("duration", e.target.value)}
                placeholder="0:06"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">File Size</label>
              <input
                value={form.file_size}
                onChange={(e) => set("file_size", e.target.value)}
                placeholder="48MB"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">FPS</label>
              <select
                value={form.fps}
                onChange={(e) => set("fps", e.target.value)}
                className="field-input"
              >
                <option value="60fps">60fps</option>
                <option value="120fps">120fps</option>
              </select>
            </div>
            <div>
              <label className="field-label">Resolution</label>
              <select
                value={form.resolution}
                onChange={(e) => set("resolution", e.target.value)}
                className="field-input"
              >
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
                <option value="4K">4K</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-4 mb-4">
            <div>
              <label className="field-label">Thumbnail URL</label>
              <input
                value={form.thumbnail_url}
                onChange={(e) => set("thumbnail_url", e.target.value)}
                placeholder="https://res.cloudinary.com/..."
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Download — No BG URL</label>
              <input
                value={form.dl_no_bg}
                onChange={(e) => set("dl_no_bg", e.target.value)}
                placeholder="https://drive.google.com/..."
                className="field-input font-mono text-sm"
              />
            </div>
            <div>
              <label className="field-label">Download — With BG URL</label>
              <input
                value={form.dl_with_bg}
                onChange={(e) => set("dl_with_bg", e.target.value)}
                placeholder="https://drive.google.com/..."
                className="field-input font-mono text-sm"
              />
            </div>
            <div>
              <label className="field-label">Download — 720p URL</label>
              <input
                value={form.dl_720p}
                onChange={(e) => set("dl_720p", e.target.value)}
                placeholder="https://drive.google.com/..."
                className="field-input font-mono text-sm"
              />
            </div>
            <div>
              <label className="field-label">
                Download — 4K URL{" "}
                <span className="text-white/20 font-normal">
                  (leave blank if not available)
                </span>
              </label>
              <input
                value={form.dl_4k}
                onChange={(e) => set("dl_4k", e.target.value)}
                placeholder="https://drive.google.com/..."
                className="field-input font-mono text-sm"
              />
            </div>
            <div>
              <label className="field-label">
                Tags{" "}
                <span className="text-white/20 font-normal text-[10px]">
                  (comma separated)
                </span>
              </label>
              <input
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Water Breathing, Sword, Blue Aura"
                className="field-input"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 mb-5">
            {[
              { k: "is_published", l: "Published" },
              { k: "is_new", l: "Mark as New" },
              { k: "is_trending", l: "Mark as Trending" },
            ].map(({ k, l }) => (
              <label key={k} className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => set(k, !form[k])}
                  className={`w-10 h-5.5 rounded-full border transition-all relative ${form[k] ? "bg-[#FF3D00] border-[#FF3D00]" : "border-white/15 bg-white/5"}`}
                  style={{ width: "40px", height: "22px" }}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${form[k] ? "left-5" : "left-0.5"}`}
                  />
                </div>
                <span className="text-sm font-semibold text-white/60">{l}</span>
              </label>
            ))}
          </div>

          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 bg-white/5 text-white/50 font-semibold text-sm rounded-xl border border-white/10 hover:bg-white/8 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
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
              ) : editItem ? (
                "Save Changes"
              ) : (
                "Add Twixtor"
              )}
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.length === 0 ? (
          <div className="col-span-3 flex flex-col items-center py-20 border border-dashed border-white/8 rounded-2xl">
            <p className="text-sm text-white/25 mb-4">No twixtors yet.</p>
            <button
              onClick={openAdd}
              className="px-5 py-2.5 bg-[#FF3D00] text-white font-bold text-sm rounded-xl"
            >
              Add First Twixtor
            </button>
          </div>
        ) : (
          items.map((t) => (
            <div
              key={t.id}
              className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors"
            >
              <div className="relative aspect-video overflow-hidden bg-white/5">
                {t.thumbnail_url && (
                  <img
                    src={t.thumbnail_url}
                    alt=""
                    className="w-full h-full object-cover"
                    style={{ filter: "brightness(.5)" }}
                  />
                )}
                <div className="absolute top-2 left-2 flex gap-1.5">
                  {t.is_new && (
                    <span className="text-[9px] font-black bg-[#FF3D00] text-white px-2 py-0.5 rounded">
                      NEW
                    </span>
                  )}
                  {t.is_trending && (
                    <span className="text-[9px] font-black bg-yellow-400/20 text-yellow-400 border border-yellow-400/25 px-2 py-0.5 rounded">
                      HOT
                    </span>
                  )}
                </div>
                <div className="absolute top-2 right-2 flex gap-1.5">
                  <span className="text-[9px] font-black bg-black/50 text-white/50 px-2 py-0.5 rounded">
                    {t.resolution}
                  </span>
                  <span className="text-[9px] font-black bg-black/50 text-white/50 px-2 py-0.5 rounded">
                    {t.fps}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[10px] text-[#EC4899] font-black uppercase tracking-wider mb-1">
                  {t.anime} · {t.character || "—"}
                </p>
                <p className="text-sm font-bold text-white mb-3 line-clamp-1">
                  {t.title}
                </p>
                {/* Quick toggles */}
                <div className="flex gap-2 flex-wrap mb-3">
                  <button
                    onClick={() =>
                      toggleField(t.id, "is_published", !t.is_published)
                    }
                    className={`text-[9px] font-black px-2.5 py-1 rounded-full border transition-all ${t.is_published ? "bg-green-400/10 text-green-400 border-green-400/20" : "bg-white/5 text-white/25 border-white/10"}`}
                  >
                    {t.is_published ? "✓ Published" : "Draft"}
                  </button>
                  <button
                    onClick={() =>
                      toggleField(t.id, "is_trending", !t.is_trending)
                    }
                    className={`text-[9px] font-black px-2.5 py-1 rounded-full border transition-all ${t.is_trending ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" : "bg-white/5 text-white/25 border-white/10"}`}
                  >
                    {t.is_trending ? "🔥 Trending" : "Trending"}
                  </button>
                  <button
                    onClick={() => toggleField(t.id, "is_new", !t.is_new)}
                    className={`text-[9px] font-black px-2.5 py-1 rounded-full border transition-all ${t.is_new ? "bg-[#FF3D00]/10 text-[#FF3D00] border-[#FF3D00]/20" : "bg-white/5 text-white/25 border-white/10"}`}
                  >
                    {t.is_new ? "⚡ New" : "New"}
                  </button>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/5">
                  <button
                    onClick={() => openEdit(t)}
                    className="text-white/20 hover:text-white transition-colors p-1"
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
                    onClick={() => handleDelete(t.id)}
                    className="text-white/20 hover:text-red-400 transition-colors p-1"
                  >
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
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <style>{`.field-label{display:block;font-size:10px;font-weight:800;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.15em;margin-bottom:6px}.field-input{width:100%;padding:10px 13px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#fff;font-family:inherit;font-size:13px;outline:none;transition:.2s}.field-input::placeholder{color:rgba(255,255,255,.2)}.field-input:focus{border-color:rgba(255,61,0,.5);background:rgba(255,255,255,.06)}select.field-input option{background:#111}`}</style>
    </div>
  );
}
