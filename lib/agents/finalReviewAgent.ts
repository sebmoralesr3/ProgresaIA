import type { Project } from "@/types/project";

export function buildFinalDocument(project: Partial<Project>) {
  const specific = project.objectives?.specific?.map((item, index) => `${index + 1}. ${item}`).join("\n") || "";
  const activities =
    project.activities?.map((group) => `Objetivo: ${group.objective}\n- ${group.activities.join("\n- ")}`).join("\n\n") || "";
  const budgetTotal = project.budget?.reduce((sum, item) => sum + Number(item.totalValue || 0), 0) || 0;

  return `# ${project.title || "Proyecto social comunitario"}

## 1. Resumen ejecutivo
${project.idea || "Proyecto orientado a transformar una necesidad comunitaria priorizada con participación juvenil."}

## 2. Problema identificado
${project.problem?.description || ""}

Población afectada: ${project.problem?.affectedPopulation || project.beneficiaries?.direct || ""}
Territorio: ${project.problem?.territory || project.territory || ""}
Causas: ${project.problem?.causes || ""}
Consecuencias: ${project.problem?.consequences || ""}

## 3. Justificación
El proyecto es pertinente porque responde a una necesidad sentida por la comunidad y propone una ruta ejecutable, participativa y medible.

## 4. Población beneficiaria
Directa: ${project.beneficiaries?.direct || ""}
Indirecta: ${project.beneficiaries?.indirect || ""}
Caracterización: ${project.beneficiaries?.characterization || ""}

## 5. Objetivo general
${project.objectives?.general || ""}

## 6. Objetivos específicos
${specific}

## 7. Metodología y actividades
${activities}

## 8. Cronograma
${project.timeline?.map((item) => `${item.month}: ${item.activities}`).join("\n") || ""}

## 9. Presupuesto
Total estimado: COP ${budgetTotal.toLocaleString("es-CO")}
${project.budget?.map((item) => `${item.category}: ${item.description} - COP ${Number(item.totalValue || 0).toLocaleString("es-CO")}`).join("\n") || ""}

## 10. Indicadores y metas
${project.indicators?.map((item) => `${item.indicator}: ${item.goal} (${item.measurement})`).join("\n") || ""}

## 11. Resultados esperados
${project.expectedResults?.map((item) => `- ${item}`).join("\n") || "- Comunidad vinculada y capacidades fortalecidas."}

## 12. Riesgos y estrategias de mitigación
${project.risks?.map((item) => `${item.risk}: ${item.mitigation}`).join("\n") || ""}

## 13. Aliados estratégicos
${project.allies?.join(", ") || ""}

## 14. Fuentes de financiación recomendadas
${project.fundingSources?.join(", ") || ""}

## 15. Conclusión
Este proyecto convierte una idea juvenil en una ruta social ejecutable, con enfoque territorial, objetivos claros, actividades, presupuesto e indicadores para hacer seguimiento.`;
}
