// Admin reports list is temporarily disabled for deployment (Supabase not yet configured).
// Stubbed to a static placeholder so the build never queries Supabase here.
// To restore: uncomment the block below and delete this placeholder.

export default function AdminReportsPage() {
  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
        Admin reports panel is temporarily disabled.
      </p>
    </div>
  );
}

/*
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AdminReportRow from "@/components/admin/AdminReportRow";
import { Plus } from "lucide-react";
import type { Report } from "@/types";

export default async function AdminReportsPage() {
  const supabase = await createClient();
  const { data: reports, error } = await supabase
    .from("reports")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="p-5 sm:p-8 lg:p-10">
      {/* Header }
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif font-bold mb-1" style={{ fontSize: "30px", color: "var(--ink-dark)" }}>
            Reports
          </h1>
          <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
            Manage your accounting reports and documents.
          </p>
        </div>
        <Link href="/admin/reports/new" className="btn btn-sage">
          <Plus size={14} /> New Report
        </Link>
      </div>

      {/* Table }
      <div
        style={{ background: "var(--white)", border: "1px solid var(--line-light)", boxShadow: "var(--shadow-card)" }}
      >
        {error ? (
          <p className="p-8 font-sans text-center" style={{ color: "var(--ink-muted)" }}>
            Failed to load reports.
          </p>
        ) : !reports?.length ? (
          <div className="p-16 text-center">
            <p className="font-serif font-semibold mb-2" style={{ fontSize: "20px", color: "var(--ink-dark)" }}>
              No reports yet
            </p>
            <p className="font-sans mb-6" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
              Create your first accounting report to get started.
            </p>
            <Link href="/admin/reports/new" className="btn btn-sage">
              <Plus size={14} /> New Report
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" style={{ borderCollapse: "collapse", minWidth: "700px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--line-light)", background: "var(--cream)" }}>
                  {["Title", "Type", "Status", "Date", "Actions"].map((h) => (
                    <th
                      key={h}
                      className="text-left font-sans font-semibold px-5 py-3.5"
                      style={{ fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-muted)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(reports as Report[]).map((r) => (
                  <AdminReportRow key={r.id} report={r} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
*/
