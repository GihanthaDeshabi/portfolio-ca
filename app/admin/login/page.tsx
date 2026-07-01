// Admin login is temporarily disabled for deployment (Supabase auth not yet configured).
// Stubbed to a static placeholder so the build never touches Supabase here.
// To restore: uncomment the block below and delete this placeholder.

export default function AdminLoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "var(--cream)" }}
    >
      <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Admin login is temporarily disabled.
      </p>
    </div>
  );
}

/*
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BotanicalIcon } from "@/components/ui/BotanicalIcon";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword(form);
    if (error) {
      toast.error("Invalid credentials.");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "var(--cream)" }}
    >
      <div
        className="w-full max-w-md p-10"
        style={{ background: "var(--white)", border: "1px solid var(--line-light)", boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex items-center gap-2.5 mb-8">
          <BotanicalIcon className="w-8 h-8" />
          <div>
            <div className="font-serif font-semibold" style={{ fontSize: "17px", color: "var(--ink-dark)" }}>
              Life By Numbers
            </div>
            <span className="font-sans font-medium uppercase" style={{ fontSize: "8px", letterSpacing: "0.18em", color: "var(--ink-muted)" }}>
              Admin Panel
            </span>
          </div>
        </div>

        <h1 className="font-serif font-bold mb-1" style={{ fontSize: "26px" }}>Sign in</h1>
        <p className="font-sans mb-7" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
          Access the admin dashboard.
        </p>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <label className="eyebrow mb-1.5" style={{ fontSize: "9.5px" }}>Email</label>
            <input
              className="input-base"
              type="email"
              name="email"
              value={form.email}
              onChange={handle}
              placeholder="admin@example.com"
              required
              autoComplete="email"
            />
          </div>
          <div>
            <label className="eyebrow mb-1.5" style={{ fontSize: "9.5px" }}>Password</label>
            <input
              className="input-base"
              type="password"
              name="password"
              value={form.password}
              onChange={handle}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-sage w-full justify-center mt-2"
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
*/
