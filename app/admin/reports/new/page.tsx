// Admin "new report" page is temporarily disabled for deployment (Supabase not yet configured).
// Stubbed to a static placeholder so the build never touches Supabase/Storage here.
// To restore: uncomment the block below and delete this placeholder.

export default function NewReportPage() {
  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Admin report creation is temporarily disabled.
      </p>
    </div>
  );
}

/*
import ReportForm from "@/components/admin/ReportForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewReportPage() {
  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <Link
        href="/admin/reports"
        className="inline-flex items-center gap-1.5 mb-6 font-sans transition-colors duration-200"
        style={{ fontSize: "13px", color: "var(--ink-muted)" }}
        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--ink-dark)")}
        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--ink-muted)")}
      >
        <ChevronLeft size={14} /> Back to Reports
      </Link>
      <h1 className="font-serif font-bold mb-1" style={{ fontSize: "28px", color: "var(--ink-dark)" }}>
        New Report
      </h1>
      <p className="font-sans mb-8" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Upload a new accounting report or document.
      </p>
      <ReportForm />
    </div>
  );
}
*/
