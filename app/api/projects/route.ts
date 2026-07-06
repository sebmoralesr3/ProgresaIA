import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { createInitialProjectState, normalizeProjectState } from "@/lib/projectState";
import { professionalProjectTitle } from "@/lib/projectDisplay";
import Project from "@/models/Project";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
    await connectToDatabase();
    const filter = user.role === "admin" ? {} : { userId: user.id };
    const projects = await Project.find(filter).sort({ updatedAt: -1 }).lean();
    return NextResponse.json({ projects });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al listar proyectos." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Debes iniciar sesión para crear un proyecto." }, { status: 401 });
    let body: { idea?: string; category?: string } = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }
    const idea = body.idea?.trim() || "";
    const category = body.category?.trim() || "";
    await connectToDatabase();
    const project = await Project.create(
      normalizeProjectState({
        ...createInitialProjectState(),
        userId: user.id,
        ownerName: user.name,
        ownerUsername: user.username,
        userName: user.name,
        ...(idea
          ? {
              title: professionalProjectTitle({ idea, category: category ? [category] : [] }),
              idea,
              category: category ? [category] : [],
              messages: [
                {
                  role: "assistant",
                  content:
                    "Hola, soy Progresa. Ya tengo una primera idea. Te haré preguntas cortas para convertirla en un proyecto social claro y ejecutable.",
                  createdAt: new Date()
                },
                {
                  role: "user",
                  content: idea,
                  createdAt: new Date()
                }
              ]
            }
          : {})
      })
    );
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al crear proyecto." }, { status: 500 });
  }
}
