import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { normalizeProjectState } from "@/lib/projectState";
import Project from "@/models/Project";
import type { Project as ProjectType } from "@/types/project";

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
    await connectToDatabase();
    const project = (await Project.findById(params.id).lean()) as ProjectType | null;
    if (!project) return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
    if (user.role !== "admin" && String(project.userId || "") !== user.id) {
      return NextResponse.json({ error: "No tienes acceso a este proyecto." }, { status: 403 });
    }
    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al obtener proyecto." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
    await connectToDatabase();
    const project = await Project.findById(params.id);
    if (!project) return NextResponse.json({ error: "Proyecto no encontrado." }, { status: 404 });
    if (user.role !== "admin" && String(project.userId || "") !== user.id) {
      return NextResponse.json({ error: "No tienes acceso a este proyecto." }, { status: 403 });
    }

    Object.assign(project, normalizeProjectState({ ...project.toObject(), ...body }));
    await project.save();
    return NextResponse.json({ project });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al actualizar proyecto." }, { status: 500 });
  }
}
