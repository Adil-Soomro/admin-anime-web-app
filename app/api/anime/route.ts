import { createApiClient } from "@/lib/supabase/admin-client";
import { NextRequest, NextResponse } from "next/server";

const supabase = await createApiClient();
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log(body);

    const payload = {
      title: body.title.trim(),
      slug: body.slug.trim(),
      description: body.description || null,
      cover_url: body.cover_url || null,
      banner_url: body.banner_url || null,
      genre: body.genre,
      status: body.status,
      year: body.year ? Number(body.year) : 0,
      total_episodes: body.total_episodes ? Number(body.total_episodes) : 0,
      studio: body.studio || null,
      rating: body.rating ? Number(body.rating) : null,
      is_published: body.is_published,
      is_featured: body.is_featured,
    };

    const { data, error } = await supabase.from("anime").insert([payload]);

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { success: true, data, message: "Data Inserted SuccessFully!" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Internal Server Error - Try Again Later!" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();

  const { id, ...payload } = body;

  const { error } = await supabase.from("anime").update(payload).eq("id", id);

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 },
    );
  }
  return NextResponse.json(
    { success: true, message: "Updated Successfully!" },
    { status: 200 },
  );
}
