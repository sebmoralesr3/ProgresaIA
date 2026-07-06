import { NextRequest, NextResponse } from "next/server";
import { generateProjectPdf } from "@/lib/pdf";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Project from "@/models/Project";
import type { Project as ProjectType } from "@/types/project";

export async function POST(request: NextRequest) {
  try {
    const { projectId } = await request.json();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
    await connectToDatabase();
    const project = (await Project.findById(projectId).lean()) as ProjectType | null;
    if (!project) return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
    if (user.role !== "admin" && String(project.userId || "") !== user.id) {
      return NextResponse.json({ error: "No tienes acceso a este proyecto." }, { status: 403 });
    }
    if (!project.finalDocument) return NextResponse.json({ error: "Primero genera el documento final." }, { status: 422 });

    const pdf = await generateProjectPdf(project);
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="progresa-caribe-proyecto.pdf"`
      }
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al generar PDF." }, { status: 500 });
  }
}
