import type { Project } from "@/types/project";

export function FinalDocumentPreview({ project }: { project: Project }) {
  if (!project.finalDocument) return null;
  return (
    <section className="rounded-lg border border-[#ded3c4] bg-white/65 p-4">
      <h2 className="mb-3 font-semibold text-teal-dark">Documento final</h2>
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-lg bg-canvas p-3 text-xs leading-5 text-ink/75">
        {project.finalDocument}
      </pre>
    </section>
  );
}
