import { createClient } from "./server";
import type { Anime, Episode, Twixtor, AnimeRequest, Report } from "@/types";

// ── ANIME ──────────────────────────────────────────────────────────────────

/** Fetch all published anime — for browse page */
export async function getAllAnime({
  genre,
  status,
  sort = "created_at",
  q,
  page = 1,
  perPage = 12,
}: {
  genre?: string;
  status?: string;
  sort?: string;
  q?: string;
  page?: number;
  perPage?: number;
} = {}) {
  const supabase = await createClient();
  let query = supabase
    .from("anime")
    .select("*", { count: "exact" })
    .eq("is_published", true);

  if (genre && genre !== "All") query = query.contains("genre", [genre]);
  if (status && status !== "All") query = query.eq("status", status);
  if (q) query = query.ilike("title", `%${q}%`);

  if (sort === "rating") query = query.order("rating", { ascending: false });
  else if (sort === "title") query = query.order("title", { ascending: true });
  else if (sort === "episodes")
    query = query.order("total_episodes", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  const from = (page - 1) * perPage;
  query = query.range(from, from + perPage - 1);

  const { data, error, count } = await query;
  return { data: (data as Anime[]) || [], error, total: count || 0 };
}

/** Fetch single anime by slug — for detail page */
export async function getAnimeBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("anime")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  return { data: data as Anime | null, error };
}

/** Fetch latest N anime — for homepage / new releases */
export async function getLatestAnime(limit = 12) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("anime")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return { data: (data as Anime[]) || [], error };
}

/** Fetch top rated anime */
export async function getTopRatedAnime(limit = 10) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("anime")
    .select("*")
    .eq("is_published", true)
    .order("rating", { ascending: false })
    .limit(limit);
  return { data: (data as Anime[]) || [], error };
}

/** Fetch anime by genre */
export async function getAnimeByGenre(genre: string, limit = 20) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("anime")
    .select("*")
    .eq("is_published", true)
    .contains("genre", [genre])
    .order("rating", { ascending: false })
    .limit(limit);
  return { data: (data as Anime[]) || [], error };
}

/** Search anime by title */
export async function searchAnime(q: string, limit = 10) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("anime")
    .select("id, title, slug, cover_url, genre, status, year, rating")
    .eq("is_published", true)
    .ilike("title", `%${q}%`)
    .limit(limit);
  return { data: data || [], error };
}

// Search anime by isFeatured
export async function getFeaturedAnime() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("anime")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true);
  return { data: data || [], error };
}

// ── EPISODES ───────────────────────────────────────────────────────────────

/** Fetch all episodes for an anime */
export async function getEpisodesByAnimeId(animeId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("episodes")
    .select("*")
    .eq("anime_id", animeId)
    .order("episode_number", { ascending: true });
  return { data: (data as Episode[]) || [], error };
}

// ── TWIXTORS ───────────────────────────────────────────────────────────────

/** Fetch all published twixtors */
export async function getAllTwixtors({
  anime,
  fps,
  resolution,
  sort = "created_at",
  q,
}: {
  anime?: string;
  fps?: string;
  resolution?: string;
  sort?: string;
  q?: string;
} = {}) {
  const supabase = await createClient();
  let query = supabase.from("twixtors").select("*").eq("is_published", true);

  if (anime && anime !== "All") query = query.eq("anime", anime);
  if (fps && fps !== "All FPS") query = query.eq("fps", fps);
  if (resolution && resolution !== "All Res")
    query = query.eq("resolution", resolution);
  if (q)
    query = query.or(
      `title.ilike.%${q}%,anime.ilike.%${q}%,character.ilike.%${q}%`,
    );

  if (sort === "trending")
    query = query
      .order("is_trending", { ascending: false })
      .order("created_at", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  const { data, error } = await query;
  return { data: (data as Twixtor[]) || [], error };
}

/** Fetch single twixtor by id */
export async function getTwixtorById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("twixtors")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .single();
  return { data: data as Twixtor | null, error };
}

/** Fetch trending twixtors */
export async function getTrendingTwixtors(limit = 3) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("twixtors")
    .select("*")
    .eq("is_published", true)
    .eq("is_trending", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return { data: (data as Twixtor[]) || [], error };
}

// ── REQUESTS ───────────────────────────────────────────────────────────────

/** Submit a new anime request */
export async function submitRequest(payload: {
  title: string;
  genre?: string;
  year?: string;
  notes?: string;
  contact?: string;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("requests")
    .insert([{ ...payload, status: "pending" }])
    .select()
    .single();
  return { data, error };
}

// ── REPORTS ────────────────────────────────────────────────────────────────

/** Submit a new issue report */
export async function submitReport(payload: {
  type: string;
  anime: string;
  episode?: string;
  quality?: string;
  details: string;
  url?: string;
  contact?: string;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reports")
    .insert([{ ...payload, status: "open" }])
    .select()
    .single();
  return { data, error };
}
