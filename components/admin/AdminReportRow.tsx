"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import toast from "react-hot-toast";
import type { Report } from "@/types";
import { Eye, Pencil, Trash2, X } from "lucide-react";

export default function AdminReportRow({ report }: { report: Report }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const confirmDelete = async () => {
    setDeleting(true);
    const supabase = createClient();

    // Delete file from storage
    await supabase.storage.from("reports").remove([report.file_path]);

    // Delete row
    const { error } = await supabase.from("reports").delete().eq("id", report.id);
    if (error) {
      toast.error("Failed to delete report.");
    } else {
      toast.success("Report deleted.");
      router.refresh();
    }
    setDeleting(false);
    setShowModal(false);
  };

  const date = new Date(report.created_at).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });

  return (
    <>
      <tr
        style={{ borderBottom: "1px solid var(--line-light)" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--cream)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "")}
      >
        <td className="px-5 py-4">
          <div className="font-sans font-semibold" style={{ fontSize: "13.5px", color: "var(--ink-dark)" }}>
            {report.title}
          </div>
          {report.subtitle && (
            <div className="font-sans mt-0.5" style={{ fontSize: "12px", color: "var(--ink-muted)" }}>
              {report.subtitle}
            </div>
          )}
        </td>
        <td className="px-5 py-4">
          <span
            className="font-sans font-semibold uppercase px-2 py-1"
            style={{
              fontSize: "9.5px",
              letterSpacing: "0.1em",
              background: report.file_type === "pdf" ? "var(--lavender-tint)" : "var(--sage-tint)",
              color: report.file_type === "pdf" ? "var(--lavender-text)" : "var(--sage-dark)",
            }}
          >
            {report.file_type.toUpperCase()}
          </span>
        </td>
        <td className="px-5 py-4">
          <span
            className="font-sans font-semibold uppercase px-2 py-1"
            style={{
              fontSize: "9.5px",
              letterSpacing: "0.1em",
              background: report.published ? "rgba(107,122,93,0.1)" : "rgba(160,152,144,0.1)",
              color: report.published ? "var(--sage-dark)" : "var(--ink-muted)",
            }}
          >
            {report.published ? "Published" : "Draft"}
          </span>
        </td>
        <td className="px-5 py-4 font-sans" style={{ fontSize: "13px", color: "var(--ink-body)" }}>
          {date}
        </td>
        <td className="px-5 py-4">
          <div className="flex items-center gap-2">
            <Link
              href={`/reports/${report.id}`}
              className="flex items-center justify-center w-8 h-8 transition-colors duration-150"
              style={{ border: "1px solid var(--line)", color: "var(--ink-body)" }}
              title="View"
            >
              <Eye size={13} />
            </Link>
            <Link
              href={`/admin/reports/${report.id}/edit`}
              className="flex items-center justify-center w-8 h-8 transition-colors duration-150"
              style={{ border: "1px solid var(--line)", color: "var(--ink-body)" }}
              title="Edit"
            >
              <Pencil size={13} />
            </Link>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center justify-center w-8 h-8 transition-colors duration-150"
              style={{ border: "1px solid var(--line)", color: "var(--ink-body)", background: "transparent", cursor: "pointer" }}
              title="Delete"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </td>
      </tr>

      {/* Delete modal */}
      {showModal && (
        <tr>
          <td colSpan={5} style={{ padding: 0 }}>
            <div
              className="fixed inset-0 z-50 flex items-center justify-center"
              style={{ background: "rgba(42,40,32,0.5)" }}
            >
              <div
                className="w-full max-w-md p-8"
                style={{ background: "var(--white)", border: "1px solid var(--line-light)", boxShadow: "var(--shadow-hover)" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif font-bold" style={{ fontSize: "22px" }}>Delete report?</h3>
                  <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-muted)" }}>
                    <X size={18} />
                  </button>
                </div>
                <p className="font-sans mb-6" style={{ fontSize: "14px", color: "var(--ink-body)" }}>
                  <strong style={{ color: "var(--ink-dark)" }}>{report.title}</strong> will be permanently deleted. This cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="btn btn-outline"
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    disabled={deleting}
                    className="btn flex-1 justify-center"
                    style={{ background: "#C0392B", color: "#fff", border: "none", opacity: deleting ? 0.7 : 1 }}
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
