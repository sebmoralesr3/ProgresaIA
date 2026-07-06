"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { ChatInput } from "@/components/ChatInput";
import { ChatMessage } from "@/components/ChatMessage";
import { CompletedProjectSummary } from "@/components/CompletedProjectSummary";
import { LoadingBubble } from "@/components/LoadingBubble";
import { ProjectEditor } from "@/components/ProjectEditor";
import { ProjectProgress } from "@/components/ProjectProgress";
import type { AuthUser } from "@/lib/auth";
import { professionalProjectTitle } from "@/lib/projectDisplay";
import type { Project, ProjectMessage } from "@/types/project";

function projectStatus(project: Project) {
  if (project.status === "completed" || project.progressPercentage >= 100) return "Completado";
  if (project.status === "draft") return "Borrador";
  return "En progreso";
}

function projectTitle(project: Project) {
  return professionalProjectTitle(project);
}

function userInitial(user: AuthUser) {
  return (user.name || user.email || user.username || "U").trim().charAt(0).toUpperCase();
}

export function ChatInterface({ initialProject, user }: { initialProject: Project; user: AuthUser }) {
  const [project, setProject] = useState<Project>(initialProject);
  const [messages, setMessages] = useState<ProjectMessage[]>(initialProject.messages || []);
  const [activeAgent, setActiveAgent] = useState("orchestrator");
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [completedView, setCompletedView] = useState<"summary" | "editor" | "chat">("summary");
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);
  const isComplete = project.status === "completed" || project.progressPercentage >= 100 || Boolean(project.finalDocument);
  const showCompletionSummary = isComplete && completedView === "summary";
  const showProjectEditor = isComplete && completedView === "editor";

  useEffect(() => {
    if (hasInteractedRef.current || isLoading) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(content: string) {
    hasInteractedRef.current = true;
    setError("");
    setIsLoading(true);
    setMessages((current) => [...current, { role: "user", content, createdAt: new Date().toISOString() }]);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: project._id, message: content })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo enviar el mensaje.");
      setProject(data.updatedProject);
      setActiveAgent(data.activeAgent);
      setMessages(data.updatedProject.messages);
    } catch (event) {
      setError(event instanceof Error ? event.message : "Ocurrió un error.");
    } finally {
      setIsLoading(false);
    }
  }

  function editCompletedProject() {
    setCompletedView("editor");
  }

  async function saveProjectEdits(updates: Partial<Project>) {
    const response = await fetch(`/api/projects/${project._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudieron guardar los cambios.");

    const documentResponse = await fetch("/api/generate-final-document", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project._id })
    });
    const documentData = await documentResponse.json();
    if (!documentResponse.ok) throw new Error(documentData.error || "Se guardó el proyecto, pero no se pudo actualizar el documento final.");

    setProject(documentData.project);
    setCompletedView("summary");
  }

  async function downloadProject() {
    setIsDownloading(true);
    setError("");
    try {
      let currentProject = project;
      if (!currentProject.finalDocument && currentProject.progressPercentage >= 90) {
        const documentResponse = await fetch("/api/generate-final-document", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId: project._id })
        });
        const data = await documentResponse.json();
        if (!documentResponse.ok) throw new Error(data.error || "No se pudo generar el documento.");
        currentProject = data.project;
        setProject(data.project);
      }

      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: currentProject._id })
      });
      if (!response.ok) throw new Error("No se pudo descargar el PDF.");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "progresa-caribe-proyecto.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } catch (event) {
      setError(event instanceof Error ? event.message : "No se pudo descargar el proyecto.");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <div className="flex h-[100dvh] max-h-[100dvh] flex-col overflow-hidden bg-[#fffaf0] text-[#35170f]">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#eee6dd] bg-white px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/welcome" className="flex items-center gap-2 text-sm font-black text-[#8c7972]">
            <ArrowLeft size={18} />
            Dashboard
          </Link>
          <span className="hidden h-6 w-px bg-[#ddd2cc] md:block" />
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ffad00]">
              <img src="/brand/progresa-butterfly.svg" alt="" className="h-5 w-5 object-contain" />
            </span>
            <h1 className="max-w-[480px] truncate text-lg font-black text-[#35170f]">{projectTitle(project)}</h1>
            <span className="hidden shrink-0 rounded-full bg-[#e4f5f0] px-3 py-1 text-sm font-black text-[#5dbfb0] md:inline-flex">
              ● {projectStatus(project)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden h-9 items-center gap-3 rounded-full border border-[#eee6dd] bg-[#fff8e8] px-4 md:flex">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-[#e8dfd4]">
              <div className="h-full rounded-full bg-[#ffad00]" style={{ width: `${project.progressPercentage}%` }} />
            </div>
            <span className="text-sm font-black text-[#35170f]">{project.progressPercentage}%</span>
          </div>
          <button
            type="button"
            onClick={downloadProject}
            disabled={isDownloading || project.progressPercentage < 90}
            className="flex h-9 items-center gap-2 rounded-full bg-[#fff1d3] px-4 text-sm font-black text-[#8c7972] transition hover:bg-[#ffe6ad] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {project.finalDocument ? <Download size={17} /> : <FileText size={17} />}
            {isDownloading ? "Preparando..." : "Descargar"}
          </button>
        </div>
      </header>

      <div className={`min-h-0 flex-1 overflow-hidden ${showCompletionSummary || showProjectEditor ? "flex" : "grid grid-cols-1 lg:grid-cols-[238px_minmax(0,1fr)]"}`}>
        {!showCompletionSummary && !showProjectEditor && <ProjectProgress project={project} />}

        {showCompletionSummary ? (
          <CompletedProjectSummary project={project} onEdit={editCompletedProject} onDownload={downloadProject} isDownloading={isDownloading} />
        ) : showProjectEditor ? (
          <ProjectEditor project={project} onCancel={() => setCompletedView("summary")} onSave={saveProjectEdits} />
        ) : (
        <section className="flex min-h-0 flex-col bg-[#fffaf0]">
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            <div className="mx-auto max-w-[900px]">
              <div className="mx-auto mb-4 flex w-fit max-w-full items-center gap-2 rounded-full border border-[#eee6dd] bg-white px-5 py-2.5 text-sm font-black text-[#8c7972] shadow-[0_8px_18px_rgba(54,32,20,0.05)]">
                <img src="/brand/progresa-butterfly.svg" alt="" className="h-5 w-5 object-contain" />
                Conversación guiada por IA · {projectTitle(project)}
              </div>

              <div className="space-y-4">
                {messages.map((message, index) => (
                  <ChatMessage key={`${message.createdAt}-${index}`} message={message} userInitial={userInitial(user)} />
                ))}
                {isLoading && <LoadingBubble />}
                {error && <div className="rounded-[18px] border border-[#ffad00]/30 bg-[#ffad00]/10 p-4 text-sm font-bold text-[#35170f]">{error}</div>}
                <div ref={bottomRef} />
              </div>
            </div>
          </div>

          <ChatInput disabled={isLoading} onSend={sendMessage} prompt={`${activeAgent === "orchestrator" ? "Progresa" : "Progresa"} · ${project.nextRecommendedAction || "Escribe tu respuesta."}`} />
        </section>
        )}
      </div>
    </div>
  );
}
