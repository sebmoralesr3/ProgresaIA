const categories = [
  "Cultura",
  "Educación",
  "Medioambiente",
  "Deporte",
  "Tecnología",
  "Emprendimiento",
  "Seguridad alimentaria",
  "Salud mental",
  "Inclusión social",
  "Participación ciudadana",
  "Ciencia, tecnología e innovación",
  "Liderazgo juvenil",
  "Desarrollo comunitario"
];

export function classifyProjectIdea(message: string) {
  const lower = message.toLowerCase();
  const matched = categories.filter((category) => lower.includes(category.toLowerCase().split(",")[0]));
  const inferred = new Set<string>(matched);

  if (/ambiente|recicl|basura|playa|rio|río|huerta|arbol|árbol/.test(lower)) inferred.add("Medioambiente");
  if (/arte|cultura|danza|musica|música|teatro|memoria/.test(lower)) inferred.add("Cultura");
  if (/colegio|educa|lectura|tutor|estudio/.test(lower)) inferred.add("Educación");
  if (/deporte|futbol|fútbol|actividad física/.test(lower)) inferred.add("Deporte");
  if (/tecnolog|ia|digital|app|program/.test(lower)) inferred.add("Tecnología");
  if (/ansiedad|depres|emocion|mental|escucha/.test(lower)) inferred.add("Salud mental");
  if (/lider|jóvenes|jovenes|participación|ciudadan/.test(lower)) inferred.add("Liderazgo juvenil");

  const category = Array.from(inferred).slice(0, 3);
  const territoryMatch = message.match(/en\s+([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ\s]{2,35})/);
  const territory = territoryMatch?.[1]?.trim() || "";

  return {
    projectType: category[0] || "Desarrollo comunitario",
    category: category.length ? category : ["Desarrollo comunitario"],
    territory,
    maturityLevel: lower.length > 120 ? "idea inicial con contexto" : "idea temprana",
    need: lower.includes("no sé") || lower.includes("no se") ? "exploración" : "formulación"
  };
}
