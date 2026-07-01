import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import ReportViewer from "@/components/ReportViewer";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import type { Report } from "@/types";

export default async function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reports")
    .select("*")
    .eq("id", id)
    .eq("published", true)
    .single();

  if (error || !data) notFound();

  const report = data as Report;

  return (
    <>
      <Navbar />
      <main>
        <section className="section-pad" style={{ background: "var(--cream)" }}>
          <div className="site-container">
            {/* Header */}
            <div className="flex items-start justify-between mb-10 gap-8 flex-wrap">
              <div>
                <span
                  className="font-sans font-bold uppercase mb-3 block"
                  style={{
                    fontSize: "9.5px", letterSpacing: "0.14em",
                    color: report.file_type === "pdf" ? "var(--lavender-text)" : "var(--sage-dark)",
                  }}
                >
                  {report.file_type.toUpperCase()}
                </span>
                <h1 className="font-serif font-bold mb-2" style={{ fontSize: "clamp(28px,3vw,40px)", color: "var(--ink-dark)" }}>
                  {report.title}
                </h1>
                {report.subtitle && (
                  <p className="font-sans" style={{ fontSize: "16px", color: "var(--ink-muted)", fontStyle: "italic" }}>
                    {report.subtitle}
                  </p>
                )}
                {report.description && (
                  <p className="font-sans mt-4 max-w-xl" style={{ fontSize: "14.5px", color: "var(--ink-body)", lineHeight: 1.8 }}>
                    {report.description}
                  </p>
                )}
              </div>
              <a
                href={report.file_url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sage shrink-0"
              >
                <Download size={14} /> Download
              </a>
            </div>

            {/* Viewer */}
            <ReportViewer report={report} />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
