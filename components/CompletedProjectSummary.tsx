"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Download,
  Edit3,
  Folder,
  Lightbulb,
  Link2,
  ListChecks,
  Megaphone,
  Share2,
  Sparkles,
  Target,
  Timer,
  Wallet,
  Wand2
} from "lucide-react";
import { professionalProjectTitle } from "@/lib/projectDisplay";
import type { Project } from "@/types/project";

function formatDate(value?: string) {
  if (!value) return "Por definir";
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

function totalBudget(project: Project) {
  return project.budget?.reduce((sum, item) => sum + Number(item.totalValue || 0), 0) || 0;
}

function Section({
  title,
  icon,
  accent,
  children,
  defaultOpen = false
}: {
  title: string;
  icon: ReactNode;
  accent: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-[16px] border border-[#eee6dd] bg-white shadow-[0_10px_24px_rgba(54,32,20,0.05)]">
      <button type="button" onClick={() => setOpen((current) => !current)} className="flex h-14 w-full items-center justify-between px-5 text-left">
        <span className="flex items-center gap-3 text-sm font-black text-[#35170f]">
          <span className="grid h-8 w-8 place-items-center rounded-full" style={{ backgroundColor: `${accent}22`, color: accent }}>
            {icon}
          </span>
          {title}
        </span>
        <ChevronDown size={16} className={`text-[#b8aaa3] transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="border-t border-[#f0e8df] px-5 py-4">
          <div className="border-l-4 pl-4 text-sm font-semibold leading-7 text-[#4b2a20]" style={{ borderColor: accent }}>
            {children}
          </div>
        </div>
      )}
    </section>
  );
}

function RecommendedStep({ index, title, text }: { index: number; title: string; text: string }) {
  const colors = ["#ffad00", "#5dbfb0", "#ee6f47"];
  return (
    <div className="flex gap-3 rounded-[14px] border border-[#eee6dd] bg-white p-4 shadow-[0_8px_18px_rgba(54,32,20,0.04)]">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-black text-[#35170f]" style={{ backgroundColor: colors[(index - 1) % colors.length] }}>
        {index}
      </span>
      <div>
        <h4 className="text-sm font-black text-[#35170f]">{title}</h4>
        <p className="mt-1 text-xs font-semibold leading-5 text-[#8c7972]">{text}</p>
      </div>
    </div>
  );
}

export function CompletedProjectSummary({
  project,
  onEdit,
  onDownload,
  isDownloading
}: {
  project: Project;
  onEdit: () => void;
  onDownload: () => void;
  isDownloading: boolean;
}) {
  const [shareMessage, setShareMessage] = useState("");
  const title = professionalProjectTitle(project);
  const budget = totalBudget(project);

  async function shareProject() {
    const shareData = {
      title,
      text: `Te comparto mi proyecto en Progresa: ${title}`,
      url: window.location.href
    };

    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(window.location.href);
        setShareMessage("Enlace copiado");
        window.setTimeout(() => setShareMessage(""), 1800);
      }
    } catch {
      setShareMessage("");
    }
  }

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#fffaf0] px-4 py-7">
      <div className="mx-auto max-w-[760px]">
        <section className="relative overflow-hidden rounded-[16px] bg-[#ffc02a] p-6 text-[#35170f] shadow-[0_14px_34px_rgba(65,43,30,0.08)]">
          <div className="absolute -right-10 -top-8 h-36 w-36 rounded-full bg-white/18" />
          <div className="absolute right-14 top-7 h-20 w-20 rounded-full bg-white/14" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-[#ffdc74] text-2xl">🎉</span>
            <div>
              <h1 className="text-2xl font-black">Tu proyecto está listo</h1>
              <p className="mt-1 text-sm font-semibold">Ya tienes una versión estructurada de tu iniciativa.</p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-[16px] border border-[#eee6dd] bg-white p-5 shadow-[0_10px_24px_rgba(54,32,20,0.05)]">
          <h2 className="text-sm font-black text-[#35170f]">Resumen del proyecto</h2>
          <div className="mt-4 grid gap-4 text-xs font-semibold text-[#35170f] md:grid-cols-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.08em] text-[#ffad00]"><Folder size={13} /> Proyecto</p>
              <p className="mt-2 line-clamp-2">{title}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.08em] text-[#5dbfb0]"><Lightbulb size={13} /> Categoría</p>
              <p className="mt-2">{project.category?.join(", ") || "Por definir"}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.08em] text-[#ee6f47]"><Calendar size={13} /> Fecha</p>
              <p className="mt-2">{formatDate(project.updatedAt || project.createdAt)}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.08em] text-[#5dbfb0]"><CheckCircle2 size={13} /> Estado</p>
              <p className="mt-2">Completado</p>
            </div>
          </div>
        </section>

        <div className="mt-5 flex flex-wrap gap-3">
          <button onClick={onDownload} disabled={isDownloading} className="flex h-11 items-center gap-2 rounded-full bg-[#ffad00] px-5 text-sm font-black text-[#35170f] shadow-[0_10px_22px_rgba(255,173,0,0.24)] disabled:opacity-60">
            <Download size={16} />
            {isDownloading ? "Preparando..." : "Descargar PDF"}
          </button>
          <button onClick={onEdit} className="flex h-11 items-center gap-2 rounded-full border border-[#eee6dd] bg-white px-5 text-sm font-black text-[#35170f]">
            <Edit3 size={16} />
            Editar proyecto
          </button>
          <button onClick={shareProject} className="flex h-11 items-center gap-2 rounded-full border border-[#eee6dd] bg-white px-5 text-sm font-black text-[#35170f]">
            <Share2 size={16} />
            {shareMessage || "Compartir"}
          </button>
        </div>

        <h3 className="mt-6 text-base font-black text-[#35170f]">Contenido del proyecto</h3>
        <div className="mt-3 space-y-3">
          <Section title="Diagnóstico" icon={<Target size={16} />} accent="#ee6f47" defaultOpen>
            <p>{project.problem?.description || project.idea}</p>
            {(project.problem?.territory || project.territory) && <p className="mt-2">Territorio: {project.problem?.territory || project.territory}</p>}
          </Section>
          <Section title="Objetivos" icon={<Wand2 size={16} />} accent="#5dbfb0" defaultOpen>
            <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[#5dbfb0]">Objetivo general</p>
            <p>{project.objectives?.general || "Objetivo general en construcción."}</p>
            <p className="mt-3 text-[11px] font-black uppercase tracking-[0.08em] text-[#5dbfb0]">Objetivos específicos</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {(project.objectives?.specific || []).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Section>
          <Section title="Actividades" icon={<Sparkles size={16} />} accent="#ffad00">
            <div className="space-y-3">
              {(project.activities || []).map((group, index) => (
                <div key={`${group.objective}-${index}`}>
                  {group.objective && <p className="font-black">{group.objective}</p>}
                  <ul className="mt-1 list-disc pl-5">
                    {group.activities?.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Cronograma" icon={<Timer size={16} />} accent="#5dbfb0">
            <ul className="space-y-1">
              {(project.timeline || []).map((item) => <li key={`${item.month}-${item.activities}`}><strong>{item.month}:</strong> {item.activities}</li>)}
            </ul>
          </Section>
          <Section title="Presupuesto" icon={<Wallet size={16} />} accent="#ee6f47">
            <p className="font-black">Total estimado: COP {budget.toLocaleString("es-CO")}</p>
            <ul className="mt-2 space-y-1">
              {(project.budget || []).map((item, index) => (
                <li key={`${item.category}-${index}`}>{item.category}: {item.description} - COP {Number(item.totalValue || 0).toLocaleString("es-CO")}</li>
              ))}
            </ul>
          </Section>
          <Section title="Indicadores" icon={<ListChecks size={16} />} accent="#5dbfb0">
            <ul className="space-y-1">
              {(project.indicators || []).map((item, index) => <li key={`${item.indicator}-${index}`}>{item.indicator}: {item.goal} ({item.measurement})</li>)}
            </ul>
          </Section>
        </div>

        <h3 className="mt-7 flex items-center gap-2 text-base font-black text-[#35170f]"><Sparkles size={17} className="text-[#ffad00]" /> Próximos pasos recomendados</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <RecommendedStep index={1} title="Busca aliados en tu comunidad" text="Acércate a centros culturales, colegios, líderes barriales o instituciones que puedan apoyar." />
          <RecommendedStep index={2} title="Presenta tu proyecto" text="Usa el PDF como base para solicitar apoyo institucional o comunitario." />
          <RecommendedStep index={3} title="Contacta voluntarios" text="Invita personas con habilidades útiles para acompañar las actividades." />
          <RecommendedStep index={4} title="Abre una convocatoria" text="Difunde el proyecto en redes sociales, colegios y espacios comunitarios." />
          <RecommendedStep index={5} title="Explora fondos juveniles" text="Busca programas locales, ONG o convocatorias que financien iniciativas sociales." />
          <RecommendedStep index={6} title="Crea un equipo de trabajo" text="Define responsables para dividir tareas y hacer seguimiento." />
        </div>

        <section className="mt-6 rounded-[16px] border border-[#f2dfa0] bg-[#fff4cf] p-6 text-center">
          <h3 className="text-lg font-black text-[#35170f]">¿Listo para compartirlo con el mundo?</h3>
          <p className="mt-2 text-sm font-semibold text-[#8c7972]">Descarga tu proyecto en PDF y empieza a conseguir aliados.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button onClick={onDownload} disabled={isDownloading} className="flex h-11 items-center gap-2 rounded-full bg-[#ffad00] px-5 text-sm font-black text-[#35170f] disabled:opacity-60">
              <Download size={16} />
              Descargar PDF
            </button>
            <button onClick={shareProject} className="flex h-11 items-center gap-2 rounded-full border border-[#eee6dd] bg-white px-5 text-sm font-black text-[#35170f]">
              <Link2 size={16} />
              Compartir enlace
            </button>
            <a href="/inspiracion" className="flex h-11 items-center gap-2 rounded-full border border-[#eee6dd] bg-white px-5 text-sm font-black text-[#35170f]">
              <Megaphone size={16} />
              Nuevo proyecto
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
