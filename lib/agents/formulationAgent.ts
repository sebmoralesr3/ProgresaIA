import type { Project } from "@/types/project";

export function buildFormulationPrompt(project: Partial<Project>, message: string, ragContext: unknown) {
  return `Actúa como agente de formulación. Estado del proyecto: ${JSON.stringify(project)}.
Mensaje del usuario: ${message}
Contexto RAG: ${JSON.stringify(ragContext)}
Actualiza campos técnicos de diagnóstico, beneficiarios, objetivos, actividades, cronograma, indicadores, riesgos, aliados o financiación según la etapa actual. Haz máximo dos preguntas.`;
}
