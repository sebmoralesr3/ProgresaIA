import { NextRequest, NextResponse } from "next/server";
import { buildFinalDocument } from "@/lib/agents/finalReviewAgent";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { isReadyForFinalDocument, normalizeProjectState } from "@/lib/projectState";
import Project from "@/models/Project";

export async function POST(request: NextRequest) {
  try {
    const { projectId } = await request.json();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
    await connectToDatabase();
    const project = await Project.findById(projectId);
    if (!project) return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
    if (user.role !== "admin" && String(project.userId || "") !== user.id) {
      return NextResponse.json({ error: "No tienes acceso a este proyecto." }, { status: 403 });
    }
    if (!isReadyForFinalDocument(project.toObject())) {
      return NextResponse.json({ error: "El proyecto aún tiene campos incompletos.", missingFields: project.missingFields }, { status: 422 });
    }

    project.finalDocument = buildFinalDocument(project.toObject());
    Object.assign(project, normalizeProjectState(project.toObject()));
    await project.save();
    return NextResponse.json({ project, finalDocument: project.finalDocument });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al generar documento final." }, { status: 500 });
  }
}
