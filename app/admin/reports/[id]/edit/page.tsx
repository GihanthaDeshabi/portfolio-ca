// Admin "edit report" page is temporarily disabled for deployment (Supabase not yet configured).
// Stubbed to a static placeholder so the build never touches Supabase/Storage here.
// To restore: uncomment the block below and delete this placeholder.

export default function EditReportPage() {
  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Admin report editing is temporarily disabled.
      </p>
    </div>
  );
}

/*
import { createClient } from "@/lib/supabase/server";
import ReportForm from "@/components/admin/ReportForm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Report } from "@/types";

export default async function EditReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase.from("reports").select("*").eq("id", id).single();

  if (error || !data) notFound();

  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <Link
        href="/admin/reports"
        className="inline-flex items-center gap-1.5 mb-6 font-sans transition-colors duration-200"
        style={{ fontSize: "13px", color: "var(--ink-muted)" }}
      >
        <ChevronLeft size={14} /> Back to Reports
      </Link>
      <h1 className="font-serif font-bold mb-1" style={{ fontSize: "28px", color: "var(--ink-dark)" }}>
        Edit Report
      </h1>
      <p className="font-sans mb-8" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Update the details or replace the file for this report.
      </p>
      <ReportForm report={data as Report} />
    </div>
  );
}
*/
