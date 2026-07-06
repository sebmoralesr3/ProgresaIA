type DisplayProject = {
  title?: string;
  idea?: string;
  category?: string[];
  progressPercentage?: number;
  messages?: unknown[];
};

const defaultTitles = new Set(["nuevo proyecto comunitario", "proyecto comunitario", ""]);
const greetingOnly = /^(h+o+l+a+|h+o+l+i+|hey|buenas|buenos dias|buenas tardes|buenas noches)[!¡.\s]*$/i;

function clean(value?: string) {
  return (value || "").replace(/\s+/g, " ").trim();
}

function sentenceCase(value: string) {
  const normalized = value.toLowerCase();
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function isEmptyDraftProject(project: DisplayProject) {
  const title = clean(project.title).toLowerCase();
  return !clean(project.idea) && (project.progressPercentage || 0) === 0 && defaultTitles.has(title);
}

export function professionalProjectTitle(project: DisplayProject) {
  const title = clean(project.title);
  const idea = clean(project.idea);
  const category = clean(project.category?.[0]);

  if (title && !defaultTitles.has(title.toLowerCase()) && !greetingOnly.test(title) && title.length > 10) {
    return sentenceCase(title);
  }

  if (idea && !greetingOnly.test(idea) && idea.length > 18) {
    const trimmedIdea = idea
      .replace(/^quiero\s+(crear|hacer|organizar|desarrollar)\s+/i, "")
      .replace(/^me gustaria\s+(crear|hacer|organizar|desarrollar)\s+/i, "");
    const compact = trimmedIdea.length > 64 ? `${trimmedIdea.slice(0, 61)}...` : trimmedIdea;
    return sentenceCase(compact);
  }

  if (category) return `Proyecto de ${category.toLowerCase()}`;
  return "Proyecto comunitario en construcción";
}

export function professionalProjectIdea(project: DisplayProject) {
  const idea = clean(project.idea);
  if (!idea || greetingOnly.test(idea) || idea.length < 8) return "Idea en construcción";
  return idea;
}
