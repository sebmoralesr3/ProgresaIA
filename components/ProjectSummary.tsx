import { formatCurrency } from "@/lib/utils";
import type { Project } from "@/types/project";

export function ProjectSummary({ project, activeAgent }: { project: Project; activeAgent?: string }) {
  const total = project.budget?.reduce((sum, item) => sum + Number(item.totalValue || 0), 0) || 0;
  return (
    <section className="rounded-lg border border-[#ded3c4] bg-white/55 p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h2 className="font-semibold text-teal-dark">Proyecto en construcción</h2>
        {activeAgent && <span className="rounded-full bg-teal-light px-2 py-1 text-xs text-teal-dark">{activeAgent}</span>}
      </div>
      <div className="space-y-3 text-sm text-ink/72">
        <p>
          <span className="font-semibold text-ink">Idea: </span>
          {project.idea || "Aún por definir"}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.category?.map((item) => (
            <span key={item} className="rounded-full border border-teal/20 bg-teal-light px-2 py-1 text-xs text-teal-dark">
              {item}
            </span>
          ))}
        </div>
        <p>
          <span className="font-semibold text-ink">Territorio: </span>
          {project.territory || project.problem?.territory || "Por definir"}
        </p>
        <p>
          <span className="font-semibold text-ink">Objetivo: </span>
          {project.objectives?.general || "Por construir"}
        </p>
        <p>
          <span className="font-semibold text-ink">Presupuesto: </span>
          {formatCurrency(total)}
        </p>
        <p className="rounded-lg bg-beige p-3">
          <span className="font-semibold text-ink">Siguiente acción: </span>
          {project.nextRecommendedAction || "Continúa la conversación con Progresa."}
        </p>
      </div>
    </section>
  );
}
