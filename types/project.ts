export type ProjectStage =
  | "idea"
  | "classification"
  | "problem"
  | "beneficiaries"
  | "objectives"
  | "activities"
  | "timeline"
  | "budget"
  | "indicators"
  | "risks_allies_funding"
  | "final_document";

export type StageStatus = "pending" | "in_progress" | "completed";
export type ProjectStatus = "draft" | "in_progress" | "completed";
export type MessageRole = "user" | "assistant" | "system";

export type ProjectMessage = {
  role: MessageRole;
  content: string;
  createdAt: string | Date;
};

export type BudgetItem = {
  category: string;
  description: string;
  quantity: number;
  unitValue: number;
  totalValue: number;
};

export type Indicator = {
  indicator: string;
  goal: string;
  measurement: string;
};

export type Project = {
  _id: string;
  userId?: string;
  ownerName?: string;
  ownerUsername?: string;
  title: string;
  userName?: string;
  currentStage: ProjectStage;
  nextStage: ProjectStage;
  status: ProjectStatus;
  progressPercentage: number;
  projectType: string;
  territory: string;
  maturityLevel: string;
  missingFields: string[];
  nextRecommendedAction: string;
  idea: string;
  category: string[];
  problem: {
    description: string;
    affectedPopulation: string;
    territory: string;
    causes: string;
    consequences: string;
  };
  beneficiaries: {
    direct: string;
    indirect: string;
    quantity: number;
    ageRange: string;
    characterization: string;
    territory: string;
  };
  objectives: {
    general: string;
    specific: string[];
  };
  activities: Array<{
    objective: string;
    activities: string[];
  }>;
  timeline: Array<{
    month: string;
    activities: string;
  }>;
  budget: BudgetItem[];
  indicators: Indicator[];
  risks: Array<{
    risk: string;
    mitigation: string;
  }>;
  allies: string[];
  fundingSources: string[];
  expectedResults: string[];
  finalDocument: string;
  messages: ProjectMessage[];
  stageStatus: Record<ProjectStage, StageStatus>;
  createdAt: string;
  updatedAt: string;
};

export type AgentName =
  | "orchestrator"
  | "classifier"
  | "exploration"
  | "formulation"
  | "budget"
  | "final_review";

export type AgentResult = {
  assistantMessage: string;
  activeAgent: AgentName;
  updatedFields: Partial<Project>;
  currentStage: ProjectStage;
  nextStage: ProjectStage;
  missingFields: string[];
  nextRecommendedAction: string;
  isReadyForFinalDocument: boolean;
};
