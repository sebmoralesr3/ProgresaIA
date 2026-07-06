import type { BudgetItem, Project } from "@/types/project";

export function normalizeBudget(items: BudgetItem[] = []) {
  return items.map((item) => ({
    ...item,
    quantity: Number(item.quantity || 1),
    unitValue: Number(item.unitValue || 0),
    totalValue: Number(item.quantity || 1) * Number(item.unitValue || 0)
  }));
}

export function buildBudgetPrompt(project: Partial<Project>, message: string, ragContext: unknown) {
  return `Actúa como agente de presupuesto social. Estado: ${JSON.stringify(project)}.
Mensaje: ${message}
Contexto: ${JSON.stringify(ragContext)}
Genera o ajusta presupuesto con rubro, descripción, cantidad, valor unitario y valor total. Usa pesos colombianos. Si faltan datos, recomienda valores prudentes y pregunta máximo dos cosas.`;
}
