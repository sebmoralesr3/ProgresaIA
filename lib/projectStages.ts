import type { ProjectStage } from "@/types/project";

export const projectStages: ProjectStage[] = [
  "idea",
  "classification",
  "problem",
  "beneficiaries",
  "objectives",
  "activities",
  "timeline",
  "budget",
  "indicators",
  "risks_allies_funding",
  "final_document"
];

export const stageLabels: Record<ProjectStage, string> = {
  idea: "Idea",
  classification: "Clasificación",
  problem: "Diagnóstico",
  beneficiaries: "Beneficiarios",
  objectives: "Objetivos",
  activities: "Actividades",
  timeline: "Cronograma",
  budget: "Presupuesto",
  indicators: "Indicadores",
  risks_allies_funding: "Riesgos y financiación",
  final_document: "Documento final"
};

export function getNextStage(stage: ProjectStage): ProjectStage {
  const index = projectStages.indexOf(stage);
  return projectStages[Math.min(index + 1, projectStages.length - 1)];
}
