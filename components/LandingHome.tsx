"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  Download,
  Dumbbell,
  Flame,
  Flower2,
  GraduationCap,
  Leaf,
  Lightbulb,
  MessageSquare,
  Rocket,
  Send,
  Sparkles,
  Trophy,
  Users
} from "lucide-react";
import type { AuthUser } from "@/lib/auth";

const impactAreas = [
  { label: "Cultura", icon: Flower2 },
  { label: "Educación", icon: GraduationCap },
  { label: "Medioambiente", icon: Leaf },
  { label: "Tecnología", icon: Bot },
  { label: "Deporte", icon: Dumbbell },
  { label: "Emprendimiento", icon: Rocket },
  { label: "Salud mental", icon: Brain },
  { label: "Inclusión social", icon: Users }
];

const processSteps = [
  {
    title: "Cuéntanos tu idea",
    text: "Escribe en palabras simples lo que quieres hacer. No necesitas estructura ni formato especial.",
    icon: MessageSquare
  },
  {
    title: "Responde preguntas sencillas",
    text: "La IA te guía con preguntas cortas para entender tu visión y a quién quieres ayudar.",
    icon: Lightbulb
  },
  {
    title: "La IA organiza la información",
    text: "En segundos, el asistente estructura tu proyecto con objetivos, actividades y cronograma.",
    icon: Sparkles
  },
  {
    title: "Descarga tu proyecto",
    text: "Obtén un documento completo y profesional listo para presentar o buscar apoyo.",
    icon: Download
  }
];

const benefits = [
  {
    title: "No necesitas experiencia",
    text: "La IA te guía paso a paso. No importa si es tu primer proyecto.",
    icon: CheckCircle2
  },
  {
    title: "Organiza tus ideas",
    text: "Convierte pensamientos sueltos en una estructura clara con objetivos y resultados.",
    icon: BookOpen
  },
  {
    title: "Crea proyectos más rápido",
    text: "Lo que antes tomaba días, con Progresa lo tienes listo en menos de 30 minutos.",
    icon: Flame
  },
  {
    title: "Aumenta tus posibilidades de apoyo",
    text: "Un proyecto bien estructurado tiene más opciones de conseguir financiamiento y aliados.",
    icon: Trophy
  }
];

function BrandLogo({ light = false, stacked = false }: { light?: boolean; stacked?: boolean }) {
  return (
    <div className={`${stacked ? "flex-col items-center gap-1" : "items-center gap-2"} flex leading-none`}>
      <img src="/brand/progresa-butterfly.svg" alt="" className="h-9 w-9 object-contain" />
      <img
        src="/brand/progresa-text.svg"
        alt="Progresa"
        className={`h-[18px] w-auto object-contain ${light ? "brightness-0 invert" : ""}`}
      />
    </div>
  );
}

function StarField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-70">
      {Array.from({ length: 18 }).map((_, index) => (
        <Sparkles
          key={index}
          size={index % 3 === 0 ? 30 : 20}
          className="absolute text-[#ffd55a]"
          style={{
            left: `${8 + ((index * 17) % 86)}%`,
            top: `${8 + ((index * 23) % 82)}%`,
            opacity: index % 2 === 0 ? 0.5 : 0.28
          }}
        />
      ))}
    </div>
  );
}

export function LandingHome({ user }: { user?: AuthUser | null }) {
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
    <div className="min-h-[100dvh] bg-[#3a160d] font-sans text-[#402319]">
      <header className="sticky top-0 z-40 border-b border-[#f0e7d8] bg-white">
        <div className="mx-auto flex h-[66px] max-w-6xl items-center justify-between px-5">
          <BrandLogo />
          <nav className="hidden items-center gap-10 text-sm font-bold text-[#4c3329] md:flex">
            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#chat">Chat</a>
            {user?.role === "admin" && <Link href="/admin">Admin</Link>}
          </nav>
          <div className="flex items-center gap-3">
            {!user && (
              <Link href="/login" className="rounded-full border-2 border-[#ffad00] px-5 py-2 text-sm font-black text-[#24130d]">
                Iniciar chat
              </Link>
            )}
            {user && (
              <button onClick={startProject} className="rounded-full border-2 border-[#ffad00] px-5 py-2 text-sm font-black text-[#24130d]">
                Iniciar chat
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="inicio">
        <section className="relative min-h-[calc(100dvh-66px)] overflow-hidden bg-[#fffaf1]">
          <img src="/brand/hero-background.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="relative mx-auto flex min-h-[calc(100dvh-66px)] max-w-6xl flex-col items-center justify-center px-5 py-14 text-center">
            <div className="mb-4 flex flex-col items-center justify-center gap-3">
              <img src="/brand/progresa-butterfly.svg" alt="" className="h-[68px] w-[68px] object-contain md:h-[84px] md:w-[84px]" />
              <img src="/brand/progresa-text.svg" alt="Progresa" className="h-[42px] w-auto object-contain md:h-[58px]" />
            </div>
            <h1 className="mt-10 text-3xl font-black leading-tight text-[#3b1d15] md:text-[42px]">Ideas que se convierten en proyectos</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg font-bold leading-8 text-[#6b554e]">
              Transforma una idea para tu comunidad en un proyecto social organizado con ayuda de inteligencia artificial.
            </p>
            <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row">
              <button onClick={startProject} className="rounded-full bg-[#ffb000] px-10 py-4 text-sm font-black text-white shadow-[0_18px_36px_rgba(255,176,0,0.28)] transition hover:bg-[#ff9d00]">
                Iniciar mi proyecto
              </button>
              <a href="#proceso" className="rounded-full border-2 border-[#d8cabc] bg-white px-10 py-4 text-sm font-black text-[#43271d]">
                Ver cómo funciona
              </a>
            </div>
            <div className="mt-12 flex items-center gap-4 text-sm font-bold text-[#755e55]">
              <div className="flex -space-x-2">
                {["#ffad00", "#4db8a8", "#f36f4b", "#ffde75"].map((color) => (
                  <span key={color} className="h-8 w-8 rounded-full border-2 border-white" style={{ backgroundColor: color }} />
                ))}
              </div>
              <span>+2,400 jóvenes ya crearon su proyecto</span>
            </div>
          </div>
        </section>

        <section id="proceso" className="relative overflow-hidden bg-white py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(255,230,155,0.24),transparent_24%),radial-gradient(circle_at_100%_40%,rgba(83,195,177,0.18),transparent_25%)]" />
          <div className="relative mx-auto max-w-6xl px-5">
            <p className="text-center text-xs font-black uppercase tracking-[0.22em] text-[#ffad00]">El proceso</p>
            <h2 className="mt-4 text-center text-4xl font-black leading-tight text-[#ee6f4f] md:text-5xl">Cuatro pasos para tu proyecto</h2>
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="rounded-2xl border border-[#eadfd2] bg-white p-8 text-center shadow-[0_12px_35px_rgba(47,34,25,0.06)]">
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#5ec0ae] text-white">
                      <Icon size={28} />
                    </div>
                    <h3 className="mt-7 text-lg font-black text-[#3a2018]">{step.title}</h3>
                    <p className="mx-auto mt-3 max-w-sm text-sm font-semibold leading-6 text-[#9a8176]">{step.text}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-14 text-center">
              <button onClick={startProject} className="rounded-full bg-[#ffb000] px-9 py-4 text-sm font-black text-[#3d210f]">
                Probarlo ahora, es gratis →
              </button>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-white py-24">
          <StarField />
          <div className="relative mx-auto max-w-6xl px-5 text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#8db8aa]">Áreas de impacto</p>
            <h2 className="mt-3 text-4xl font-black text-[#ee6f4f] md:text-5xl">¿Qué puedes crear?</h2>
            <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
              {impactAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <div key={area.label} className="rounded-2xl border border-[#edf0ed] bg-white p-7 shadow-[0_10px_28px_rgba(47,34,25,0.04)]">
                    <Icon className="mx-auto text-[#5ec0ae]" size={28} />
                    <p className="mt-4 text-sm font-black text-[#3b2119]">{area.label}</p>
                  </div>
                );
              })}
            </div>
            <p className="mt-10 text-sm font-semibold text-[#8b756d]">¿Tu idea no encaja aquí? Cuéntanosla igual, la IA se adapta.</p>
          </div>
        </section>

        <section id="chat" className="relative overflow-hidden bg-[#fffaf1] py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(65,190,169,0.38),transparent_30%),radial-gradient(circle_at_100%_80%,rgba(255,133,83,0.25),transparent_30%),radial-gradient(circle_at_50%_95%,rgba(255,203,85,0.2),transparent_30%)]" />
          <div className="relative mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#6bbfaf]">Conversación real</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-[#3b1d15] md:text-5xl">Así de fácil es hablar con Progresa</h2>
              <p className="mt-5 text-lg font-semibold leading-8 text-[#8b756d]">
                No necesitas llenar formularios. Solo cuéntale tu idea como lo harías con un amigo.
              </p>
              <ul className="mt-8 space-y-3 text-sm font-black text-[#594137]">
                <li className="flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-[#ffb000]" />Respuestas instantáneas</li>
                <li className="flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-[#5ec0ae]" />Preguntas diseñadas para jóvenes</li>
                <li className="flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-[#ee6f4f]" />Proyecto listo al final</li>
              </ul>
            </div>

            <div className="mx-auto mt-16 max-w-[520px] overflow-hidden rounded-3xl bg-[#ffbd24] shadow-[0_28px_70px_rgba(74,42,21,0.25)]">
              <div className="flex items-center gap-3 px-6 py-5 text-white">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white">
                  <img src="/brand/progresa-butterfly.svg" alt="" className="h-7 w-7 object-contain" />
                </div>
                <div>
                  <p className="font-black">Progresa</p>
                  <p className="text-xs font-bold opacity-90">Activo ahora</p>
                </div>
              </div>
              <div className="space-y-4 bg-[#fff8dc] px-6 py-6">
                <p className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#ee6f4f] px-5 py-4 text-sm font-bold leading-6 text-white">
                  Quiero crear talleres de fotografía para jóvenes de mi barrio.
                </p>
                <p className="max-w-[86%] rounded-2xl rounded-tl-sm bg-white px-5 py-4 text-sm font-bold leading-6 text-[#5b4339] shadow-sm">
                  ¡Excelente idea! Para empezar, dime: ¿qué problema quieres resolver con estos talleres?
                </p>
                <p className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#ee6f4f] px-5 py-4 text-sm font-bold leading-6 text-white">
                  Muchos jóvenes no tienen actividades en las tardes.
                </p>
                <p className="max-w-[86%] rounded-2xl rounded-tl-sm bg-white px-5 py-4 text-sm font-bold leading-6 text-[#5b4339] shadow-sm">
                  Entendido. ¿Cuántos jóvenes participarían y qué edades tienen?
                </p>
                <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#b09b90]">
                  <span className="flex-1 text-left">Escribe tu idea...</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffb000] text-white">
                    <Send size={16} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="nosotros" className="relative overflow-hidden bg-white py-28">
          <StarField />
          <div className="relative mx-auto max-w-6xl px-5">
            <p className="text-center text-xs font-black uppercase tracking-[0.22em] text-[#6bbfaf]">¿Por qué Progresa?</p>
            <h2 className="mt-3 text-center text-4xl font-black text-[#3b1d15] md:text-5xl">Diseñado para ti</h2>
            <div className="mt-14 grid gap-7 md:grid-cols-2">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="flex gap-5 rounded-2xl bg-[#fff2b8] p-7 shadow-[0_14px_34px_rgba(255,176,0,0.16)]">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ffe68b] text-[#ffad00]">
                      <Icon size={23} />
                    </div>
                    <div>
                      <h3 className="font-black text-[#3b2119]">{benefit.title}</h3>
                      <p className="mt-2 text-sm font-semibold leading-6 text-[#8c756b]">{benefit.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#ffb000] py-24 text-center text-white">
          <StarField />
          <div className="relative mx-auto max-w-4xl px-5">
            <h2 className="text-5xl font-black leading-tight md:text-6xl">
              No necesitas ser experto.
              <br />
              Solo necesitas una idea.
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg font-bold leading-8 text-[#563111]">
              Del barrio, la escuela o la universidad puede nacer el próximo gran proyecto social.
            </p>
            <button onClick={startProject} className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#3a160d] px-10 py-5 text-sm font-black text-white shadow-[0_18px_44px_rgba(58,22,13,0.25)]">
              Iniciar mi proyecto
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-[#3a160d] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1fr_2fr] md:items-center">
          <BrandLogo light />
          <nav className="grid gap-4 text-sm font-bold md:grid-cols-4">
            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#proceso">Eventos</a>
            <a href="#chat">Redes</a>
          </nav>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-8 text-xs font-bold opacity-90">2026 IA Chatbot. All Rights Reserved.</div>
      </footer>
    </div>
  );
}
