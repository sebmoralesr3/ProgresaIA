import { NextRequest, NextResponse } from "next/server";
import { runOrchestrator } from "@/lib/agents/orchestrator";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { normalizeProjectState } from "@/lib/projectState";
import Project from "@/models/Project";

export async function POST(request: NextRequest) {
  try {
    const { projectId, message } = await request.json();
    if (!projectId || !message) return NextResponse.json({ error: "projectId y message son requeridos." }, { status: 400 });
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });

    await connectToDatabase();
    const project = await Project.findById(projectId);
    if (!project) return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
    if (user.role !== "admin" && String(project.userId || "") !== user.id) {
      return NextResponse.json({ error: "No tienes acceso a este proyecto." }, { status: 403 });
    }

    project.messages.push({ role: "user", content: message, createdAt: new Date() });
    const result = await runOrchestrator(project.toObject(), message);

    Object.assign(
      project,
      normalizeProjectState({
        ...project.toObject(),
        ...result.updatedFields,
        currentStage: result.currentStage,
        nextStage: result.nextStage,
        missingFields: result.missingFields,
        nextRecommendedAction: result.nextRecommendedAction
      })
    );
    project.messages.push({ role: "assistant", content: result.assistantMessage, createdAt: new Date() });
    await project.save();

    return NextResponse.json({
      assistantMessage: result.assistantMessage,
      updatedProject: project,
      currentStage: project.currentStage,
      nextStage: project.nextStage,
      activeAgent: result.activeAgent,
      usedRagContext: result.usedRagContext,
      isReadyForFinalDocument: result.isReadyForFinalDocument
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error en el chat." }, { status: 500 });
  }
}
