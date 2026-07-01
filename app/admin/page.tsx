// Admin dashboard is temporarily disabled for deployment (Supabase not yet configured).
// Stubbed to a static placeholder so the build never queries Supabase here.
// To restore: uncomment the block below and delete this placeholder.

export default function AdminDashboard() {
  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Admin dashboard is temporarily disabled.
      </p>
    </div>
  );
}

/*
import { createClient } from "@/lib/supabase/server";
import { FileText, Mail, Users } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [{ count: reports }, { count: contacts }, { count: subscribers }] = await Promise.all([
    supabase.from("reports").select("*", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("*", { count: "exact", head: true }),
    supabase.from("newsletter_subscribers").select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "Total Reports",       value: reports     ?? 0, icon: FileText },
    { label: "Contact Submissions", value: contacts    ?? 0, icon: Mail },
    { label: "Subscribers",         value: subscribers ?? 0, icon: Users },
  ];

  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <h1 className="font-serif font-bold mb-1" style={{ fontSize: "30px", color: "var(--ink-dark)" }}>
        Dashboard
      </h1>
      <p className="font-sans mb-8" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Welcome back. Here's an overview of your portfolio.
      </p>

      <div className="grid gap-5 grid-cols-1 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-5 p-6"
            style={{ background: "var(--white)", border: "1px solid var(--line-light)", boxShadow: "var(--shadow-card)" }}
          >
            <div
              className="flex items-center justify-center w-12 h-12"
              style={{ background: "var(--lavender-tint)" }}
            >
              <Icon size={20} style={{ color: "var(--lavender-text)" }} />
            </div>
            <div>
              <div className="font-serif font-bold" style={{ fontSize: "28px", color: "var(--ink-dark)", lineHeight: 1 }}>
                {value}
              </div>
              <div className="font-sans mt-1" style={{ fontSize: "12.5px", color: "var(--ink-body)" }}>
                {label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
*/
