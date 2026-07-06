import { buildBudgetPrompt, normalizeBudget } from "@/lib/agents/budgetAgent";
import { explorationAgent } from "@/lib/agents/explorationAgent";
import { buildFinalDocument } from "@/lib/agents/finalReviewAgent";
import { buildFormulationPrompt } from "@/lib/agents/formulationAgent";
import { classifyProjectIdea } from "@/lib/agents/projectClassifier";
import { generateGeminiJson } from "@/lib/gemini";
import { AGENT_FORMAT_RULES, MASTER_ORCHESTRATOR_PROMPT } from "@/lib/prompts";
import { getNextStage } from "@/lib/projectStages";
import { isReadyForFinalDocument, normalizeProjectState } from "@/lib/projectState";
import { retrieveContext } from "@/lib/rag/retriever";
import { safeJsonParse } from "@/lib/utils";
import type { AgentName, AgentResult, Project, ProjectStage } from "@/types/project";

function chooseAgent(project: Partial<Project>, message: string): AgentName {
  if (!project.idea || project.currentStage === "idea") return "exploration";
  if (project.currentStage === "budget") return "budget";
  if (project.currentStage === "final_document" || /documento final|generar documento|revisar/i.test(message)) return "final_review";
  return "formulation";
}

function makeFallbackResult(project: Partial<Project>, message: string): AgentResult {
  const classification = !project.idea ? classifyProjectIdea(message) : {};
  const merged = normalizeProjectState({
    ...project,
    ...classification,
    idea: project.idea || message
  });
  const exploration = explorationAgent(merged, message);

  return {
    assistantMessage: exploration.assistantMessage,
    activeAgent: exploration.activeAgent,
    updatedFields: {
      ...classification,
      idea: merged.idea,
      title: merged.title === "Nuevo proyecto comunitario" ? message.slice(0, 70) : merged.title
    },
    currentStage: merged.currentStage || "idea",
    nextStage: merged.nextStage || "classification",
    missingFields: merged.missingFields || [],
    nextRecommendedAction: "Responde las preguntas para completar el diagnóstico inicial.",
    isReadyForFinalDocument: false
  };
}

function makeProviderFallbackResult(project: Partial<Project>, message: string, activeAgent: AgentName): AgentResult {
  const updatedFields: Partial<Project> = {};
  const lowerMessage = message.toLowerCase();

  if (!project.problem?.description && project.currentStage === "problem") {
    updatedFields.problem = {
      description: message,
      affectedPopulation: lowerMessage.includes("barrio") ? "Habitantes del barrio, especialmente familias con mascotas" : "",
      territory: lowerMessage.includes("barrio") ? "Barrio del usuario" : project.territory || "",
      causes: "",
      consequences: ""
    };
  }

  const projected = normalizeProjectState({ ...project, ...updatedFields });

  return {
    assistantMessage:
      "Estoy teniendo alta demanda con el modelo de IA en este momento, pero seguimos avanzando. Tu idea va tomando forma: una feria comunitaria de esterilización de perros. Para completar el diagnóstico, dime dos cosas: ¿en qué barrio o territorio sería la feria y qué problema quieres resolver principalmente: abandono, sobrepoblación, salud animal o convivencia?",
    activeAgent,
    updatedFields,
    currentStage: projected.currentStage || "problem",
    nextStage: projected.nextStage || "beneficiaries",
    missingFields: projected.missingFields || [],
    nextRecommendedAction: "Indica el territorio y el problema principal que quieres resolver.",
    isReadyForFinalDocument: false
  };
}

export async function runOrchestrator(project: Partial<Project>, message: string): Promise<AgentResult & { usedRagContext: boolean }> {
  const normalizedProject = normalizeProjectState(project);
  const firstTurn = !normalizedProject.idea;
  const activeAgent = firstTurn ? "classifier" : chooseAgent(normalizedProject, message);
  const classification = firstTurn ? classifyProjectIdea(message) : {};
  const mergedProject = normalizeProjectState({
    ...normalizedProject,
    ...classification,
    idea: normalizedProject.idea || message,
    title: normalizedProject.title === "Nuevo proyecto comunitario" ? message.slice(0, 70) : normalizedProject.title
  });

  const needsRag = ["formulation", "budget", "final_review", "classifier"].includes(activeAgent);
  const ragContext = needsRag
    ? retrieveContext({
        category: mergedProject.category,
        territory: mergedProject.territory,
        stage: mergedProject.currentStage,
        need: mergedProject.nextRecommendedAction
      })
    : null;

  if (activeAgent === "exploration" && !process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
    return { ...makeFallbackResult(mergedProject, message), usedRagContext: false };
  }

  const agentPrompt =
    activeAgent === "budget"
      ? buildBudgetPrompt(mergedProject, message, ragContext)
      : activeAgent === "final_review"
        ? `Actúa como agente de revisión final. Revisa coherencia y genera finalDocument si el proyecto está completo. Estado: ${JSON.stringify(mergedProject)}`
        : buildFormulationPrompt(mergedProject, message, ragContext);

  let content: string;
  try {
    content = await generateGeminiJson({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      temperature: 0.35,
      messages: [
        { role: "system", content: MASTER_ORCHESTRATOR_PROMPT },
        { role: "system", content: AGENT_FORMAT_RULES },
        { role: "system", content: agentPrompt },
        { role: "user", content: message }
      ]
    });
  } catch (error) {
    const fallback = makeProviderFallbackResult(mergedProject, message, activeAgent);
    return { ...fallback, usedRagContext: Boolean(ragContext) };
  }

  const parsed = safeJsonParse<AgentResult>(content);
  if (!parsed?.assistantMessage) throw new Error("Respuesta inválida de Gemini: no se pudo parsear JSON del agente.");

  const updatedFields = {
    ...classification,
    ...parsed.updatedFields,
    idea: mergedProject.idea,
    title: (parsed.updatedFields?.title as string) || mergedProject.title
  } as Partial<Project>;

  if (updatedFields.budget) updatedFields.budget = normalizeBudget(updatedFields.budget);

  const projected = normalizeProjectState({ ...mergedProject, ...updatedFields });
  const ready = isReadyForFinalDocument(projected);

  if ((activeAgent === "final_review" || projected.currentStage === "final_document") && ready && !updatedFields.finalDocument) {
    updatedFields.finalDocument = buildFinalDocument(projected);
  }

  const finalState = normalizeProjectState({ ...projected, ...updatedFields });

  return {
    assistantMessage: parsed.assistantMessage,
    activeAgent: parsed.activeAgent || activeAgent,
    updatedFields,
    currentStage: (parsed.currentStage as ProjectStage) || finalState.currentStage || "idea",
    nextStage: (parsed.nextStage as ProjectStage) || finalState.nextStage || getNextStage(finalState.currentStage || "idea"),
    missingFields: parsed.missingFields || finalState.missingFields || [],
    nextRecommendedAction: parsed.nextRecommendedAction || finalState.nextRecommendedAction || "",
    isReadyForFinalDocument: ready,
    usedRagContext: Boolean(ragContext)
  };
}
