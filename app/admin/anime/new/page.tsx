// app/(admin)/admin/anime/new/page.tsx
// app/(admin)/admin/anime/[id]/edit/page.tsx  ← same component, different mode
"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

const GENRES = [
  "Action",
  "Adventure",
  "Romance",
  "Horror",
  "Comedy",
  "Fantasy",
  "Sci-Fi",
  "Historical",
  "Thriller",
  "Supernatural",
  "Dark Fantasy",
  "Psychological",
  "Mecha",
  "Sports",
  "Slice of Life",
  "Isekai",
  "Military",
  "Drama",
  "Mystery",
];
const STUDIOS = [
  "MAPPA",
  "ufotable",
  "Wit Studio",
  "Bones",
  "Madhouse",
  "A-1 Pictures",
  "Toei Animation",
  "Pierrot",
  "White Fox",
  "Shaft",
  "PA Works",
  "Kyoto Animation",
  "J.C.Staff",
  "Production I.G",
  "TMS Entertainment",
];

interface AnimeForm {
  title: string;
  slug: string;
  description: string;
  cover_url: string;
  banner_url: string;
  genre: string[];
  status: "Ongoing" | "Completed";
  year: string;
  total_episodes: string;
  studio: string;
  rating: string;
  is_published: boolean;
  is_featured: boolean;
}

const DEFAULT: AnimeForm = {
  title: "",
  slug: "",
  description: "",
  cover_url: "",
  banner_url: "",
  genre: [],
  status: "Ongoing",
  year: "",
  total_episodes: "",
  studio: "",
  rating: "",
  is_published: false,
  is_featured: false,
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AnimeFormPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string | undefined;
  const isEdit = !!id;

  const [form, setForm] = useState<AnimeForm>(DEFAULT);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Load existing data when editing
  // useEffect(() => {
  //   if (!isEdit) return;
  //   (async () => {
  //     const supabase = await createClient();
  //     const { data } = await supabase
  //       .from("anime")
  //       .select("*")
  //       .eq("id", id)
  //       .single();
  //     if (data)
  //       setForm({
  //         title: data.title || "",
  //         slug: data.slug || "",
  //         description: data.description || "",
  //         cover_url: data.cover_url || "",
  //         banner_url: data.banner_url || "",
  //         genre: data.genre || [],
  //         status: data.status || "Ongoing",
  //         year: String(data.year || ""),
  //         total_episodes: String(data.total_episodes || ""),
  //         studio: data.studio || "",
  //         rating: String(data.rating || ""),
  //         is_published: !!data.is_published,
  //         is_featured: !!data.is_featured,
  //       });
  //     setFetching(false);
  //   })();
  // }, [id, isEdit]);

  const set = (k: keyof AnimeForm, v: any) =>
    setForm((p) => ({ ...p, [k]: v }));

  const toggleGenre = (g: string) =>
    set(
      "genre",
      form.genre.includes(g)
        ? form.genre.filter((x) => x !== g)
        : [...form.genre, g],
    );

  const handleTitleChange = (v: string) => {
    set("title", v);
    if (!isEdit) set("slug", slugify(v));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.slug.trim()) return;
    setLoading(true);
    setError("");

    const res = await fetch("/api/anime", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      setLoading(false);
    }

    setSuccess(true);
    setLoading(false);

    // const supabase = createClient();
    // const payload = {
    //   title: form.title.trim(),
    //   slug: form.slug.trim(),
    //   description: form.description || null,
    //   cover_url: form.cover_url || null,
    //   banner_url: form.banner_url || null,
    //   genre: form.genre,
    //   status: form.status,
    //   year: form.year ? Number(form.year) : null,
    //   total_episodes: form.total_episodes ? Number(form.total_episodes) : 0,
    //   studio: form.studio || null,
    //   rating: form.rating ? Number(form.rating) : null,
    //   is_published: form.is_published,
    //   is_featured: form.is_featured,
    // };
    // const { error } = isEdit
    //   ? await supabase.from("anime").update(payload).eq("id", id)
    //   : await supabase.from("anime").insert([payload]);
    // if (error) {
    //   setError(error.message);
    //   setLoading(false);
    // } else {
    //   setSuccess(true);
    //   setTimeout(() => router.push("/admin/anime"), 1200);
    // }
  };

  if (fetching)
    return (
      <div className="flex items-center justify-center py-32">
        <svg
          className="animate-spin text-[#FF3D00]"
          width="32"
          height="32"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="rgba(255,61,0,.25)"
            strokeWidth="3"
          />
          <path
            fill="#FF3D00"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link
          href="/admin/anime"
          className="text-white/30 hover:text-white transition-colors"
        >
          <svg
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>
        <div>
          <h1 className="text-2xl font-black text-white">
            {isEdit ? "Edit Anime" : "Add New Anime"}
          </h1>
          <p className="text-sm text-white/30">
            {isEdit
              ? "Update anime details and settings"
              : "Fill in the details to add a new anime"}
          </p>
        </div>
      </div>

      {success && (
        <div className="flex items-center gap-3 px-5 py-3.5 mb-6 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold">
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {isEdit ? "Anime updated successfully!" : "Anime added successfully!"}{" "}
          Redirecting...
        </div>
      )}
      {error && (
        <div className="flex items-center gap-3 px-5 py-3.5 mb-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Basic info card */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <h2 className="text-sm font-black text-white/50 uppercase tracking-[0.15em] mb-5">
            Basic Info
          </h2>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="field-label">
                  Title <span className="text-[#FF3D00]">*</span>
                </label>
                <input
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  required
                  placeholder="e.g. Attack on Titan"
                  className="field-input"
                />
              </div>
              <div>
                <label className="field-label">
                  Slug <span className="text-[#FF3D00]">*</span>
                </label>
                <input
                  value={form.slug}
                  onChange={(e) => set("slug", e.target.value)}
                  required
                  placeholder="attack-on-titan"
                  className="field-input font-mono text-sm"
                />
              </div>
            </div>
            <div>
              <label className="field-label">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                rows={4}
                placeholder="Brief synopsis of the anime..."
                className="field-input resize-none"
              />
            </div>
          </div>
        </div>

        {/* Media URLs */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <h2 className="text-sm font-black text-white/50 uppercase tracking-[0.15em] mb-5">
            Media
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="field-label">
                Cover Image URL{" "}
                <span className="text-white/20 font-normal text-[10px] ml-1">
                  (poster — 2:3 ratio)
                </span>
              </label>
              <input
                value={form.cover_url}
                onChange={(e) => set("cover_url", e.target.value)}
                placeholder="https://res.cloudinary.com/..."
                className="field-input"
              />
              {form.cover_url && (
                <div className="mt-2 flex items-center gap-3">
                  <img
                    src={form.cover_url}
                    alt=""
                    className="w-12 h-16 object-cover rounded-lg border border-white/10"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <p className="text-xs text-white/25">Cover preview</p>
                </div>
              )}
            </div>
            <div>
              <label className="field-label">
                Banner Image URL{" "}
                <span className="text-white/20 font-normal text-[10px] ml-1">
                  (wide — 16:9 ratio, used in hero)
                </span>
              </label>
              <input
                value={form.banner_url}
                onChange={(e) => set("banner_url", e.target.value)}
                placeholder="https://res.cloudinary.com/..."
                className="field-input"
              />
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <h2 className="text-sm font-black text-white/50 uppercase tracking-[0.15em] mb-5">
            Details
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="field-label">Status</label>
              <select
                value={form.status}
                onChange={(e) => set("status", e.target.value as any)}
                className="field-input"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="field-label">Year</label>
              <input
                type="number"
                value={form.year}
                onChange={(e) => set("year", e.target.value)}
                placeholder="2024"
                min="1960"
                max="2030"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Total Episodes</label>
              <input
                type="number"
                value={form.total_episodes}
                onChange={(e) => set("total_episodes", e.target.value)}
                placeholder="24"
                min="1"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">
                Rating <span className="text-white/20 text-[10px]">/10</span>
              </label>
              <input
                type="number"
                value={form.rating}
                onChange={(e) => set("rating", e.target.value)}
                placeholder="8.5"
                min="0"
                max="10"
                step="0.1"
                className="field-input"
              />
            </div>
          </div>
          <div>
            <label className="field-label">Studio</label>
            <select
              value={form.studio}
              onChange={(e) => set("studio", e.target.value)}
              className="field-input"
            >
              <option value="">Select studio</option>
              {STUDIOS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Genres */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <h2 className="text-sm font-black text-white/50 uppercase tracking-[0.15em] mb-4">
            Genres
          </h2>
          <div className="flex flex-wrap gap-2">
            {GENRES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => toggleGenre(g)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  form.genre.includes(g)
                    ? "bg-[#FF3D00] border-[#FF3D00] text-white"
                    : "border-white/10 text-white/40 hover:border-white/25 hover:text-white"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          {form.genre.length > 0 && (
            <p className="text-xs text-white/25 mt-3">
              Selected: {form.genre.join(", ")}
            </p>
          )}
        </div>

        {/* Publish settings */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <h2 className="text-sm font-black text-white/50 uppercase tracking-[0.15em] mb-5">
            Visibility
          </h2>
          <div className="flex flex-col gap-4">
            <Toggle
              id="is_published"
              checked={form.is_published}
              onChange={(v) => set("is_published", v)}
              label="Published"
              desc="Make this anime visible to all users on the site"
            />
            <Toggle
              id="is_featured"
              checked={form.is_featured}
              onChange={(v) => set("is_featured", v)}
              label="Featured in Carousel"
              desc="Show this anime in the hero carousel on the homepage"
              accentColor="#FF3D00"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end pb-6">
          <Link
            href="/admin/anime"
            className="px-6 py-3 bg-white/5 text-white/50 font-semibold text-sm rounded-xl border border-white/10 hover:bg-white/8 hover:text-white transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading || success}
            className="flex items-center gap-2 px-6 py-3 bg-[#FF3D00] text-white font-black text-sm rounded-xl hover:bg-[#FF5722] disabled:opacity-50 transition-all hover:scale-[1.01]"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin"
                  width="15"
                  height="15"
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
            ) : isEdit ? (
              "Save Changes"
            ) : (
              "Add Anime"
            )}
          </button>
        </div>
      </form>

      {/* Tailwind class helpers inlined */}
      <style>{`
        .field-label { display:block; font-size:10px; font-weight:800; color:rgba(255,255,255,.3); text-transform:uppercase; letter-spacing:.15em; margin-bottom:7px; }
        .field-input { width:100%; padding:11px 14px; border-radius:10px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08); color:#fff; font-family:inherit; font-size:13px; outline:none; transition:.2s; }
        .field-input::placeholder { color:rgba(255,255,255,.2); }
        .field-input:focus { border-color:rgba(255,61,0,.5); background:rgba(255,255,255,.06); }
        select.field-input option { background:#111; color:#fff; }
      `}</style>
    </div>
  );
}

function Toggle({
  id,
  checked,
  onChange,
  label,
  desc,
  accentColor = "#22C55E",
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  desc: string;
  accentColor?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-bold text-white mb-0.5">{label}</p>
        <p className="text-xs text-white/35 leading-relaxed">{desc}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full border transition-all duration-200 ${
          checked ? "border-transparent" : "border-white/15 bg-white/5"
        }`}
        style={checked ? { background: accentColor } : {}}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
            checked ? "left-5" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}
