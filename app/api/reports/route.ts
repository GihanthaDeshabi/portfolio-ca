import { NextResponse } from "next/server";

// Reports API is temporarily disabled for deployment (Supabase not yet configured).
// Stubbed to a static 503 response so the build never imports Supabase here.
// To restore: uncomment the block below and delete this placeholder.

export async function GET() {
  return NextResponse.json(
    { error: "Reports are temporarily unavailable." },
    { status: 503 }
  );
}

/*
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    console.error("Reports GET error:", err);
    return NextResponse.json({ error: "Failed to fetch reports." }, { status: 500 });
  }
}
*/
