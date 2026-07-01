"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import toast from "react-hot-toast";
import type { Report } from "@/types";
import { Upload } from "lucide-react";

interface Props {
  report?: Report;
}

export default function ReportForm({ report }: Props) {
  const router = useRouter();
  const isEdit = !!report;

  const [form, setForm] = useState({
    title:       report?.title       ?? "",
    subtitle:    report?.subtitle    ?? "",
    description: report?.description ?? "",
    published:   report?.published   ?? true,
  });
  const [file, setFile]       = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEdit && !file) { toast.error("Please select a file."); return; }

    setLoading(true);
    const supabase = createClient();

    try {
      let file_url  = report?.file_url  ?? "";
      let file_path = report?.file_path ?? "";
      let file_type = report?.file_type ?? "pdf";

      if (file) {
        // Detect file type
        const ext = file.name.split(".").pop()?.toLowerCase();
        file_type  = ext === "xlsx" || ext === "xls" ? "xlsx" : "pdf";

        // Upload
        const path = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
        const { error: uploadError } = await supabase.storage
          .from("reports")
          .upload(path, file, { upsert: true });
        if (uploadError) throw uploadError;

        // Public URL
        const { data: urlData } = supabase.storage.from("reports").getPublicUrl(path);
        file_url  = urlData.publicUrl;
        file_path = path;

        // Remove old file if editing
        if (isEdit && report.file_path) {
          await supabase.storage.from("reports").remove([report.file_path]);
        }
      }

      const payload = {
        ...form,
        file_url,
        file_path,
        file_type,
        updated_at: new Date().toISOString(),
      };

      if (isEdit) {
        const { error } = await supabase.from("reports").update(payload).eq("id", report.id);
        if (error) throw error;
        toast.success("Report updated.");
      } else {
        const { error } = await supabase.from("reports").insert(payload);
        if (error) throw error;
        toast.success("Report created.");
      }

      router.push("/admin/reports");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5 max-w-2xl">
      <div>
        <label className="eyebrow mb-1.5" style={{ fontSize: "9.5px" }}>Title *</label>
        <input className="input-base" name="title" value={form.title} onChange={handle} placeholder="Report title" required />
      </div>
      <div>
        <label className="eyebrow mb-1.5" style={{ fontSize: "9.5px" }}>Subtitle</label>
        <input className="input-base" name="subtitle" value={form.subtitle} onChange={handle} placeholder="Brief subtitle" />
      </div>
      <div>
        <label className="eyebrow mb-1.5" style={{ fontSize: "9.5px" }}>Description</label>
        <textarea
          className="input-base resize-none"
          name="description"
          value={form.description}
          onChange={handle}
          rows={4}
          placeholder="Describe this report..."
        />
      </div>

      {/* File upload */}
      <div>
        <label className="eyebrow mb-1.5" style={{ fontSize: "9.5px" }}>
          File {isEdit ? "(leave blank to keep existing)" : "*"}
        </label>
        <label
          className="flex items-center gap-3 px-4 py-5 cursor-pointer transition-colors duration-200"
          style={{ border: "1.5px dashed var(--line)", background: "var(--cream)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLLabelElement).style.borderColor = "var(--lavender)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLLabelElement).style.borderColor = "var(--line)")}
        >
          <Upload size={18} style={{ color: "var(--ink-muted)", flexShrink: 0 }} />
          <span className="font-sans" style={{ fontSize: "13px", color: "var(--ink-body)" }}>
            {file
              ? file.name
              : isEdit
              ? `Current: ${report.file_path.split("/").pop()}`
              : "Click to upload PDF or Excel file"}
          </span>
          <input
            type="file"
            accept=".pdf,.xlsx,.xls"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      {/* Published toggle */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="published"
          checked={form.published}
          onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
          className="w-4 h-4"
          style={{ accentColor: "var(--sage-btn)" }}
        />
        <label htmlFor="published" className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-dark)", cursor: "pointer" }}>
          Publish this report (visible on public site)
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-sage"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Saving..." : isEdit ? "Update Report" : "Create Report"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-outline"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
