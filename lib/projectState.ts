import { getNextStage, projectStages } from "@/lib/projectStages";
import type { Project, ProjectStage, StageStatus } from "@/types/project";

export const emptyStageStatus = (): Record<ProjectStage, StageStatus> =>
  projectStages.reduce(
    (acc, stage) => ({ ...acc, [stage]: stage === "idea" ? "in_progress" : "pending" }),
    {} as Record<ProjectStage, StageStatus>
  );

export function createInitialProjectState(): Partial<Project> {
  return {
    title: "Nuevo proyecto comunitario",
    currentStage: "idea",
    nextStage: "classification",
    status: "draft",
    progressPercentage: 0,
    projectType: "",
    territory: "",
    maturityLevel: "",
    missingFields: ["idea"],
    nextRecommendedAction: "Cuéntame en una frase cuál es la idea o necesidad que quieres trabajar.",
    idea: "",
    category: [],
    problem: {
      description: "",
      affectedPopulation: "",
      territory: "",
      causes: "",
      consequences: ""
    },
    beneficiaries: {
      direct: "",
      indirect: "",
      quantity: 0,
      ageRange: "",
      characterization: "",
      territory: ""
    },
    objectives: {
      general: "",
      specific: []
    },
    activities: [],
    timeline: [],
    budget: [],
    indicators: [],
    risks: [],
    allies: [],
    fundingSources: [],
    expectedResults: [],
    finalDocument: "",
    messages: [
      {
        role: "assistant",
        content:
          "Hola, soy Progresa. Cuéntame tu idea comunitaria con tus palabras: ¿qué te gustaría cambiar, mejorar o crear en tu barrio, colegio, universidad o comunidad?",
        createdAt: new Date()
      }
    ],
    stageStatus: emptyStageStatus()
  };
}

export function getMissingFields(project: Partial<Project>): string[] {
  const missing: string[] = [];
  if (!project.idea) missing.push("idea");
  if (!project.category?.length) missing.push("category");
  if (!project.problem?.description) missing.push("problem.description");
  if (!project.problem?.affectedPopulation) missing.push("problem.affectedPopulation");
  if (!project.problem?.territory && !project.territory) missing.push("territory");
  if (!project.beneficiaries?.direct) missing.push("beneficiaries.direct");
  if (!project.objectives?.general) missing.push("objectives.general");
  if (!project.objectives?.specific?.length) missing.push("objectives.specific");
  if (!project.activities?.length) missing.push("activities");
  if (!project.timeline?.length) missing.push("timeline");
  if (!project.budget?.length) missing.push("budget");
  if (!project.indicators?.length) missing.push("indicators");
  if (!project.risks?.length) missing.push("risks");
  if (!project.allies?.length) missing.push("allies");
  if (!project.fundingSources?.length) missing.push("fundingSources");
  return missing;
}

export function isStageComplete(project: Partial<Project>, stage: ProjectStage): boolean {
  switch (stage) {
    case "idea":
      return Boolean(project.idea);
    case "classification":
      return Boolean(project.projectType && project.category?.length);
    case "problem":
      return Boolean(project.problem?.description && project.problem?.affectedPopulation && (project.problem?.territory || project.territory));
    case "beneficiaries":
      return Boolean(project.beneficiaries?.direct && project.beneficiaries?.characterization);
    case "objectives":
      return Boolean(project.objectives?.general && project.objectives?.specific?.length);
    case "activities":
      return Boolean(project.activities?.length);
    case "timeline":
      return Boolean(project.timeline?.length);
    case "budget":
      return Boolean(project.budget?.length);
    case "indicators":
      return Boolean(project.indicators?.length);
    case "risks_allies_funding":
      return Boolean(project.risks?.length && project.allies?.length && project.fundingSources?.length);
    case "final_document":
      return Boolean(project.finalDocument);
  }
}

export function calculateProgress(project: Partial<Project>) {
  const completed = projectStages.filter((stage) => isStageComplete(project, stage)).length;
  return Math.round((completed / projectStages.length) * 100);
}

function normalizeTextList(value: unknown): string[] {
  if (!value) return [];
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const source = value as Record<string, unknown>;
    return [source.name, source.type, source.amount ? `COP ${Number(source.amount).toLocaleString("es-CO")}` : "", source.description]
      .filter(Boolean)
      .join(" - ")
      .trim()
      .split("\n")
      .filter(Boolean);
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") return item.trim();
        if (item && typeof item === "object") {
          const source = item as Record<string, unknown>;
          return [source.name, source.type, source.amount ? `COP ${Number(source.amount).toLocaleString("es-CO")}` : "", source.description]
            .filter(Boolean)
            .join(" - ");
        }
        return String(item || "").trim();
      })
      .filter(Boolean);
  }

  if (typeof value === "string") {
    const cleanValue = value.replace(/\s*\+\s*/g, " ").trim();
    if (!cleanValue) return [];

    try {
      return normalizeTextList(JSON.parse(cleanValue));
    } catch {
      return cleanValue
        .replace(/^\[|\]$/g, "")
        .split(/\n|;|\s-\s/)
        .map((item) => item.replace(/^["'\s,+]+|["'\s,+]+$/g, "").trim())
        .filter(Boolean);
    }
  }

  return [String(value).trim()].filter(Boolean);
}

export function determineCurrentStage(project: Partial<Project>): ProjectStage {
  return projectStages.find((stage) => !isStageComplete(project, stage)) || "final_document";
}

export function buildStageStatus(project: Partial<Project>): Record<ProjectStage, StageStatus> {
  const currentStage = determineCurrentStage(project);
  return projectStages.reduce((acc, stage) => {
    if (isStageComplete(project, stage)) acc[stage] = "completed";
    else if (stage === currentStage) acc[stage] = "in_progress";
    else acc[stage] = "pending";
    return acc;
  }, {} as Record<ProjectStage, StageStatus>);
}

export function normalizeProjectState<T extends Partial<Project>>(project: T): T {
  const normalizedProject = {
    ...project,
    allies: normalizeTextList(project.allies),
    fundingSources: normalizeTextList(project.fundingSources),
    expectedResults: normalizeTextList(project.expectedResults)
  };
  const currentStage = determineCurrentStage(normalizedProject);
  const missingFields = getMissingFields(normalizedProject);
  return {
    ...normalizedProject,
    currentStage,
    nextStage: getNextStage(currentStage),
    status: currentStage === "final_document" && normalizedProject.finalDocument ? "completed" : normalizedProject.idea ? "in_progress" : "draft",
    progressPercentage: calculateProgress(normalizedProject),
    missingFields,
    stageStatus: buildStageStatus(normalizedProject)
  };
}

export function isReadyForFinalDocument(project: Partial<Project>) {
  return getMissingFields(project).filter((field) => field !== "fundingSources").length === 0;
}
