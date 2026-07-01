import { NextResponse } from "next/server";

// Contact API is temporarily disabled for deployment (Supabase/Resend not yet configured).
// Stubbed to a static 503 response so the build never imports Supabase/Resend here.
// To restore: uncomment the block below and delete this placeholder.

export async function POST() {
  return NextResponse.json(
    { error: "The contact form is temporarily unavailable. Please try again later." },
    { status: 503 }
  );
}

/*
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendContactEmail } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body as {
      name: string; email: string; subject: string; message: string;
    };

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const supabase = await createClient();

    // Store in DB
    const { error: dbError } = await supabase
      .from("contact_submissions")
      .insert({ name, email, subject, message });

    if (dbError) throw dbError;

    // Send email (non-blocking — don't fail if Resend is misconfigured in dev)
    try {
      await sendContactEmail({ name, email, subject, message });
    } catch (emailErr) {
      console.warn("Email send failed (non-fatal):", emailErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
*/
