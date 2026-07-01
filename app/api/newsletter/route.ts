import { NextResponse } from "next/server";

// Newsletter API is temporarily disabled for deployment (Supabase not yet configured).
// Stubbed to a static 503 response so the build never imports Supabase here.
// To restore: uncomment the block below and delete this placeholder.

export async function POST() {
  return NextResponse.json(
    { error: "Newsletter signup is temporarily unavailable. Please try again later." },
    { status: 503 }
  );
}

/*
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json() as { email: string };
    if (!email) return NextResponse.json({ error: "Email required." }, { status: 400 });

    const supabase = await createClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ error: "Already subscribed." }, { status: 409 });
      }
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Newsletter route error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
*/
