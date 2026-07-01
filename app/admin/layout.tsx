// Admin panel is temporarily disabled for deployment (Supabase/auth not yet configured).
// This layout is stubbed to a plain passthrough so the build never touches Supabase here.
// To restore: uncomment the block below, delete the stub above it, and set ADMIN_ENABLED=true
// in middleware.ts (see comment there).

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/*
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BotanicalIcon } from "@/components/ui/BotanicalIcon";
import { LayoutDashboard, FileText, Plus, LogOut, Menu, X } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/admin",           label: "Dashboard",  icon: LayoutDashboard },
  { href: "/admin/reports",   label: "Reports",    icon: FileText },
  { href: "/admin/reports/new", label: "New Report", icon: Plus },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter();
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setEmail(data.user.email ?? "");
    });
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  // Login page renders without the sidebar layout
  if (pathname === "/admin/login") return <>{children}</>;

  return (
    <div className="min-h-screen lg:flex" style={{ background: "var(--cream)" }}>
      <div
        className="lg:hidden flex items-center justify-between px-5 h-16 sticky top-0 z-40"
        style={{ background: "var(--ink-dark)" }}
      >
        <div className="flex items-center gap-2.5">
          <BotanicalIcon className="w-6 h-6" />
          <span className="font-serif font-semibold text-white" style={{ fontSize: "14px" }}>
            Life By Numbers
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((v) => !v)}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          className="flex items-center justify-center w-9 h-9 text-white"
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={clsx(
          "w-60 flex flex-col fixed top-16 lg:top-0 h-[calc(100%-4rem)] lg:h-full z-30 transition-transform duration-200 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ background: "var(--ink-dark)", borderRight: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="hidden lg:flex items-center gap-2.5 px-6 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <BotanicalIcon className="w-7 h-7" />
          <div>
            <div className="font-serif font-semibold text-white" style={{ fontSize: "15px" }}>
              Life By Numbers
            </div>
            <span className="font-sans font-medium uppercase text-white/40" style={{ fontSize: "7.5px", letterSpacing: "0.18em" }}>
              Admin
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 font-sans font-medium transition-all duration-200",
                  { "font-semibold": active }
                )}
                style={{
                  fontSize: "13px",
                  color: active ? "#fff" : "rgba(255,255,255,0.55)",
                  background: active ? "rgba(255,255,255,0.1)" : "transparent",
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {email && (
            <p className="font-sans mb-3 truncate" style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.4)" }}>
              {email}
            </p>
          )}
          <button
            onClick={signOut}
            className="flex items-center gap-2 font-sans font-medium transition-colors duration-200"
            style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", background: "none", border: "none", cursor: "pointer" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#fff")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)")}
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 lg:ml-60 min-h-screen">
        {children}
      </main>
    </div>
  );
}
*/
