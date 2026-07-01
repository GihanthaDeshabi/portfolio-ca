"use client";

import { useEffect, useState } from "react";
import type { Report } from "@/types";

interface Props { report: Report; }

export default function ReportViewer({ report }: Props) {
  const [xlsxRows, setXlsxRows] = useState<string[][]>([]);
  const [loading, setLoading]   = useState(report.file_type === "xlsx");

  useEffect(() => {
    if (report.file_type !== "xlsx") return;

    const loadXlsx = async () => {
      try {
        const XLSX = await import("xlsx");
        const res  = await fetch(report.file_url);
        const buf  = await res.arrayBuffer();
        const wb   = XLSX.read(buf, { type: "array" });
        const ws   = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json<string[]>(ws, { header: 1 });
        setXlsxRows(data.slice(0, 40) as string[][]);
      } catch {
        setXlsxRows([]);
      } finally {
        setLoading(false);
      }
    };

    loadXlsx();
  }, [report.file_url, report.file_type]);

  if (report.file_type === "pdf") {
    return (
      <div
        className="w-full overflow-hidden"
        style={{ border: "1px solid var(--line-light)", boxShadow: "var(--shadow-card)" }}
      >
        <iframe
          src={`${report.file_url}#toolbar=1&navpanes=0`}
          title={report.title}
          className="w-full h-[480px] sm:h-[650px] lg:h-[800px]"
          style={{ border: "none", display: "block" }}
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div
        className="w-full flex items-center justify-center"
        style={{ height: "300px", border: "1px solid var(--line-light)", background: "var(--white)" }}
      >
        <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-muted)" }}>
          Loading spreadsheet preview…
        </p>
      </div>
    );
  }

  if (!xlsxRows.length) {
    return (
      <div
        className="w-full flex items-center justify-center"
        style={{ height: "300px", border: "1px solid var(--line-light)", background: "var(--white)" }}
      >
        <p className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-muted)" }}>
          Unable to preview this file. Please download it instead.
        </p>
      </div>
    );
  }

  const [headers, ...rows] = xlsxRows;

  return (
    <div
      className="w-full overflow-auto"
      style={{ border: "1px solid var(--line-light)", boxShadow: "var(--shadow-card)" }}
    >
      <table className="w-full" style={{ borderCollapse: "collapse", minWidth: "600px" }}>
        <thead style={{ background: "var(--sage-tint)" }}>
          <tr>
            {(headers ?? []).map((h, i) => (
              <th
                key={i}
                className="text-left font-sans font-semibold px-4 py-3"
                style={{ fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--sage-dark)", borderBottom: "1px solid var(--line-light)" }}
              >
                {h ?? ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              style={{ borderBottom: "1px solid var(--line-light)", background: ri % 2 === 0 ? "var(--white)" : "var(--cream)" }}
            >
              {(headers ?? []).map((_, ci) => (
                <td
                  key={ci}
                  className="font-sans px-4 py-3"
                  style={{ fontSize: "13px", color: "var(--ink-body)" }}
                >
                  {row[ci] ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p
        className="font-sans px-4 py-3 text-right"
        style={{ fontSize: "11.5px", color: "var(--ink-muted)", borderTop: "1px solid var(--line-light)" }}
      >
        Showing first 40 rows — download for the full spreadsheet.
      </p>
    </div>
  );
}
