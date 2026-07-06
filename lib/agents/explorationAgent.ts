import type { Project } from "@/types/project";

export function explorationAgent(project: Partial<Project>, message: string) {
  return {
    assistantMessage:
      project.idea || message.length > 20
        ? "Perfecto, ya tenemos una semilla de proyecto. Para aterrizarla mejor: ¿qué cambio concreto te gustaría ver en la comunidad y dónde ocurre principalmente?"
        : "Vamos paso a paso. Piensa en algo que te incomode o te emocione transformar: puede ser cultura, ambiente, educación, deporte, salud mental o tecnología. ¿Qué situación de tu comunidad te gustaría mejorar?",
    activeAgent: "exploration" as const
  };
}
