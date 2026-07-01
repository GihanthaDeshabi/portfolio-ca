import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import { FileText, Table2 } from "lucide-react";
import type { Report } from "@/types";

export default async function ReportsPage() {
  const supabase = await createClient();
  const { data: reports } = await supabase
    .from("reports")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <>
      <Navbar />
      <main>
        <section className="section-pad" style={{ background: "var(--white)" }}>
          <div className="site-container">
            <div className="text-center mb-12">
              <span className="eyebrow mb-2">Documents</span>
              <h1 className="font-serif font-bold" style={{ fontSize: "clamp(32px,3.5vw,44px)" }}>
                Accounting Reports
              </h1>
              <span className="gold-rule mx-auto mt-2" />
            </div>

            {!reports?.length ? (
              <p className="text-center font-sans" style={{ fontSize: "14.5px", color: "var(--ink-muted)" }}>
                No reports published yet.
              </p>
            ) : (
              <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {(reports as Report[]).map((r) => (
                  <Link
                    key={r.id}
                    href={`/reports/${r.id}`}
                    className="card flex flex-col p-6 group"
                    style={{ display: "flex" }}
                  >
                    <div
                      className="flex items-center justify-center w-12 h-12 mb-5"
                      style={{ background: r.file_type === "pdf" ? "var(--lavender-tint)" : "var(--sage-tint)" }}
                    >
                      {r.file_type === "pdf"
                        ? <FileText size={20} style={{ color: "var(--lavender-text)" }} />
                        : <Table2 size={20} style={{ color: "var(--sage-dark)" }} />
                      }
                    </div>
                    <span
                      className="font-sans font-bold uppercase mb-2"
                      style={{ fontSize: "9.5px", letterSpacing: "0.14em", color: r.file_type === "pdf" ? "var(--lavender-text)" : "var(--sage-dark)" }}
                    >
                      {r.file_type.toUpperCase()}
                    </span>
                    <h3 className="font-serif font-bold mb-2" style={{ fontSize: "20px", color: "var(--ink-dark)", lineHeight: 1.2 }}>
                      {r.title}
                    </h3>
                    {r.subtitle && (
                      <p className="font-sans mb-2" style={{ fontSize: "13.5px", color: "var(--ink-muted)", fontStyle: "italic" }}>
                        {r.subtitle}
                      </p>
                    )}
                    {r.description && (
                      <p className="font-sans flex-1" style={{ fontSize: "13px", color: "var(--ink-body)", lineHeight: 1.7 }}>
                        {r.description.slice(0, 100)}{r.description.length > 100 ? "…" : ""}
                      </p>
                    )}
                    <span
                      className="view-btn self-start mt-5"
                      style={{ fontSize: "11px" }}
                    >
                      View Report <span className="arr">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
