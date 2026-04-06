import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = await createClient();

  try {
    const { data } = await req.json();
    
  } catch (error) {}
}
