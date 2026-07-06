import { notFound, redirect } from "next/navigation";
import { ChatInterface } from "@/components/ChatInterface";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { normalizeProjectState } from "@/lib/projectState";
import Project from "@/models/Project";
import type { Project as ProjectType } from "@/types/project";

export default async function ProjectChatPage({ params }: { params: { projectId: string } }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  await connectToDatabase();
  const project = await Project.findById(params.projectId).lean();
  if (!project) notFound();
  if (user.role !== "admin" && String((project as any).userId || "") !== user.id) redirect("/projects");

  const serialized = normalizeProjectState(JSON.parse(JSON.stringify(project)) as ProjectType);

  return <ChatInterface initialProject={serialized} user={user} />;
}
