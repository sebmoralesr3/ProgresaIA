import { knowledgeBase } from "@/lib/rag/knowledgeBase";

type RetrieveInput = {
  category?: string[];
  territory?: string;
  stage?: string;
  need?: string;
};

export function retrieveContext({ category = [], territory = "Caribe", stage, need }: RetrieveInput) {
  const selectedCategories = category
    .map((item) => knowledgeBase.categories[item as keyof typeof knowledgeBase.categories])
    .filter(Boolean);
  const territoryData =
    knowledgeBase.territories[territory as keyof typeof knowledgeBase.territories] || knowledgeBase.territories.Caribe;

  const similarProjects = knowledgeBase.similarProjects.filter(
    (project) => category.includes(project.type) || project.territory === territory
  );

  return {
    stage,
    need,
    frameworks: knowledgeBase.frameworks,
    categoryGuidance: selectedCategories.length
      ? selectedCategories
      : [{ activities: ["talleres participativos", "diagnóstico comunitario", "encuentro de cierre"], indicators: ["personas participantes", "actividades realizadas"], budgetRange: "COP 6 a 30 millones" }],
    territoryData,
    similarProjects,
    note: "No se incluyen convocatorias reales activas si no están configuradas en la base de conocimiento."
  };
}
