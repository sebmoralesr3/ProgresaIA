"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import type { AuthUser } from "@/lib/auth";

export function Hero({ user }: { user?: AuthUser | null }) {
  const router = useRouter();

  async function startProject() {
    const response = await fetch("/api/projects", { method: "POST" });
    const data = await response.json();
    if (response.status === 401) {
      router.push("/login");
      return;
    }
    if (!response.ok) throw new Error(data.error || "No se pudo crear el proyecto.");
    router.push(`/chat/${data.project._id}`);
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[1fr_460px] lg:items-center">
      <section>
        {user && (
          <div className="mb-5 rounded-lg border border-teal/20 bg-white/65 p-4 shadow-sm">
            <p className="text-lg font-semibold text-teal-dark">Hola {user.name}</p>
            <p className="mt-1 text-sm text-ink/65">¿Listo para hacer un mejor lugar?</p>
          </div>
        )}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white/55 px-3 py-2 text-sm text-teal-dark">
          <Sparkles size={16} />
          Plataforma multiagente para proyectos sociales
        </div>
        <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-ink md:text-6xl">Conversa con Progresa</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/72">
          Tu asistente virtual para convertir ideas comunitarias en proyectos sociales ejecutables.
        </p>
        <button
          onClick={startProject}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-teal-dark"
        >
          Iniciar mi proyecto
          <ArrowRight size={18} />
        </button>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {["Preguntas guiadas", "Proyecto vivo", "PDF descargable"].map((item) => (
            <div key={item} className="rounded-lg border border-[#ded3c4] bg-white/55 p-4 text-sm font-medium text-ink/75">
              {item}
            </div>
          ))}
        </div>
      </section>
      <aside className="rounded-[8px] border border-[#ded3c4] bg-white/65 p-5 shadow-soft">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-teal text-white">
            <MessageCircle size={20} />
          </div>
          <div>
            <p className="font-semibold text-teal-dark">Progresa</p>
            <p className="text-xs text-ink/55">Agente orquestador</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-teal-light p-4 text-sm leading-6">
            Hola. Cuéntame tu idea comunitaria con tus palabras.
          </div>
          <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-teal p-4 text-sm leading-6 text-white">
            Quiero crear talleres de tecnología para jóvenes de mi barrio.
          </div>
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-teal-light p-4 text-sm leading-6">
            Suena muy potente. ¿Qué problema quieres resolver y en qué territorio ocurre?
          </div>
        </div>
      </aside>
    </main>
  );
}
