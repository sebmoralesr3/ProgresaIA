import type { Project, ProjectStage, StageStatus } from "@/types/project";
import { StageCard } from "@/components/StageCard";

const visibleStages: Array<{ stage: ProjectStage; label: string }> = [
  { stage: "idea", label: "Idea" },
  { stage: "problem", label: "Problema" },
  { stage: "beneficiaries", label: "Beneficiarios" },
  { stage: "objectives", label: "Objetivos" },
  { stage: "activities", label: "Actividades" },
  { stage: "timeline", label: "Cronograma" },
  { stage: "budget", label: "Presupuesto" },
  { stage: "indicators", label: "Indicadores" }
];

function visibleStatus(project: Project, stage: ProjectStage): StageStatus {
  if (stage === "problem" && project.stageStatus.classification === "in_progress") return "in_progress";
  return project.stageStatus[stage] || "pending";
}

export function ProjectProgress({ project }: { project: Project }) {
  const completed = visibleStages.filter(({ stage }) => visibleStatus(project, stage) === "completed").length;
  const current = visibleStages.find(({ stage }) => visibleStatus(project, stage) === "in_progress") || visibleStages[0];
  const progress = Math.max(0, Math.min(100, Math.round((completed / visibleStages.length) * 100)));

  return (
    <aside className="flex h-full flex-col border-r border-[#eee6dd] bg-white">
      <div className="border-b border-[#eee6dd] px-4 py-4">
        <h2 className="text-sm font-black text-[#35170f]">Progreso del proyecto</h2>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#ebe4de]">
          <div className="h-full rounded-full bg-[#ffad00]" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs font-black text-[#ad9d96]">
          {completed} de {visibleStages.length} pasos
        </p>
      </div>

      <div className="flex-1 space-y-1 px-3 py-3">
        {visibleStages.map(({ stage, label }) => (
          <StageCard key={stage} label={label} status={visibleStatus(project, stage)} />
        ))}
      </div>

      <div className="m-3 rounded-[14px] border border-[#eee6dd] bg-[#fffaf0] p-3">
        <p className="text-sm font-black text-[#35170f]">Ahora: {current.label}</p>
        <p className="mt-2 text-xs font-semibold leading-5 text-[#8c7972]">
          {project.nextRecommendedAction || "Continúa la conversación con Progresa."}
        </p>
      </div>
    </aside>
  );
}
