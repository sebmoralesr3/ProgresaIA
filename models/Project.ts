import mongoose, { Schema } from "mongoose";

const MessageSchema = new Schema(
  {
    role: { type: String, enum: ["user", "assistant", "system"], required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const ProjectSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true },
    ownerName: { type: String, default: "" },
    ownerUsername: { type: String, default: "" },
    title: { type: String, default: "Nuevo proyecto comunitario" },
    userName: { type: String, default: "" },
    currentStage: { type: String, default: "idea" },
    nextStage: { type: String, default: "classification" },
    status: { type: String, enum: ["draft", "in_progress", "completed"], default: "draft" },
    progressPercentage: { type: Number, default: 0 },
    projectType: { type: String, default: "" },
    territory: { type: String, default: "" },
    maturityLevel: { type: String, default: "" },
    missingFields: [{ type: String }],
    nextRecommendedAction: { type: String, default: "" },
    idea: { type: String, default: "" },
    category: [{ type: String }],
    problem: {
      description: { type: String, default: "" },
      affectedPopulation: { type: String, default: "" },
      territory: { type: String, default: "" },
      causes: { type: String, default: "" },
      consequences: { type: String, default: "" }
    },
    beneficiaries: {
      direct: { type: String, default: "" },
      indirect: { type: String, default: "" },
      quantity: { type: Number, default: 0 },
      ageRange: { type: String, default: "" },
      characterization: { type: String, default: "" },
      territory: { type: String, default: "" }
    },
    objectives: {
      general: { type: String, default: "" },
      specific: [{ type: String }]
    },
    activities: [
      {
        objective: String,
        activities: [String]
      }
    ],
    timeline: [
      {
        month: String,
        activities: String
      }
    ],
    budget: [
      {
        category: String,
        description: String,
        quantity: Number,
        unitValue: Number,
        totalValue: Number
      }
    ],
    indicators: [
      {
        indicator: String,
        goal: String,
        measurement: String
      }
    ],
    risks: [
      {
        risk: String,
        mitigation: String
      }
    ],
    allies: [{ type: String }],
    fundingSources: [{ type: String }],
    expectedResults: [{ type: String }],
    finalDocument: { type: String, default: "" },
    messages: { type: [MessageSchema], default: [] },
    stageStatus: {
      idea: { type: String, default: "in_progress" },
      classification: { type: String, default: "pending" },
      problem: { type: String, default: "pending" },
      beneficiaries: { type: String, default: "pending" },
      objectives: { type: String, default: "pending" },
      activities: { type: String, default: "pending" },
      timeline: { type: String, default: "pending" },
      budget: { type: String, default: "pending" },
      indicators: { type: String, default: "pending" },
      risks_allies_funding: { type: String, default: "pending" },
      final_document: { type: String, default: "pending" }
    }
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
