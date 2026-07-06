"use client";

import { Download, FileText } from "lucide-react";
import type { Project } from "@/types/project";

export function DownloadButton({ project, onProjectUpdate }: { project: Project; onProjectUpdate: (project: Project) => void }) {
  async function generateFinalDocument() {
    const response = await fetch("/api/generate-final-document", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project._id })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo generar el documento.");
    onProjectUpdate(data.project);
  }

  async function downloadPdf() {
    const response = await fetch("/api/generate-pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project._id })
    });
    if (!response.ok) throw new Error("No se pudo descargar el PDF.");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "progresa-caribe-proyecto.pdf";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-2">
      <button
        onClick={generateFinalDocument}
        disabled={project.progressPercentage < 90}
        className="flex items-center justify-center gap-2 rounded-full bg-orange px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
      >
        <FileText size={17} />
        Generar documento final
      </button>
      <button
        onClick={downloadPdf}
        disabled={!project.finalDocument}
        className="flex items-center justify-center gap-2 rounded-full border border-teal px-4 py-3 text-sm font-semibold text-teal-dark disabled:cursor-not-allowed disabled:opacity-45"
      >
        <Download size={17} />
        Descargar PDF
      </button>
    </div>
  );
}
