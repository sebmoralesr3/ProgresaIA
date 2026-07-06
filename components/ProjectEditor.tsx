"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Folder,
  Lightbulb,
  ListChecks,
  Save,
  Sparkles,
  Target,
  Timer,
  Wallet,
  Wand2,
  X
} from "lucide-react";
import { professionalProjectTitle } from "@/lib/projectDisplay";
import type { BudgetItem, Indicator, Project } from "@/types/project";

type EditableProject = Pick<Project, "title" | "idea" | "category" | "problem" | "objectives" | "activities" | "timeline" | "budget" | "indicators">;

function formatDate(value?: string) {
  if (!value) return "Por definir";
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

function toLines(value?: string[]) {
  return (value || []).join("\n");
}

function fromLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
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
          <div className="border-l-4 pl-4" style={{ borderColor: accent }}>
            {children}
          </div>
        </div>
      )}
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] font-black uppercase tracking-[0.08em] text-[#8c7972]">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

const inputClass =
  "w-full rounded-[14px] border border-[#e7ddd5] bg-[#fffdf8] px-4 py-3 text-sm font-semibold leading-6 text-[#35170f] outline-none transition placeholder:text-[#b6a7a0] focus:border-[#ffad00]";

export function ProjectEditor({
  project,
  onCancel,
  onSave
}: {
  project: Project;
  onCancel: () => void;
  onSave: (updates: Partial<Project>) => Promise<void>;
}) {
  const [form, setForm] = useState<EditableProject>({
    title: project.title,
    idea: project.idea,
    category: project.category || [],
    problem: project.problem,
    objectives: project.objectives,
    activities: project.activities || [],
    timeline: project.timeline || [],
    budget: project.budget || [],
    indicators: project.indicators || []
  });
  const [specificObjectives, setSpecificObjectives] = useState(toLines(project.objectives?.specific));
  const [activitiesText, setActivitiesText] = useState(
    (project.activities || []).map((group) => `${group.objective}\n${toLines(group.activities)}`).join("\n\n")
  );
  const [timelineText, setTimelineText] = useState((project.timeline || []).map((item) => `${item.month}: ${item.activities}`).join("\n"));
  const [budgetText, setBudgetText] = useState(
    (project.budget || []).map((item) => `${item.category} | ${item.description} | ${item.quantity} | ${item.unitValue}`).join("\n")
  );
  const [indicatorsText, setIndicatorsText] = useState(
    (project.indicators || []).map((item) => `${item.indicator} | ${item.goal} | ${item.measurement}`).join("\n")
  );
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  function updateForm(updates: Partial<EditableProject>) {
    setForm((current) => ({ ...current, ...updates }));
  }

  function parseActivities() {
    return activitiesText
      .split(/\n\s*\n/)
      .map((block) => {
        const lines = fromLines(block);
        return { objective: lines[0] || "", activities: lines.slice(1) };
      })
      .filter((group) => group.objective || group.activities.length);
  }

  function parseTimeline() {
    return fromLines(timelineText).map((line) => {
      const [month, ...rest] = line.split(":");
      return { month: (month || "").trim(), activities: rest.join(":").trim() || line.trim() };
    });
  }

  function parseBudget(): BudgetItem[] {
    return fromLines(budgetText).map((line) => {
      const [category = "", description = "", quantity = "1", unitValue = "0"] = line.split("|").map((item) => item.trim());
      const parsedQuantity = Number(quantity || 1);
      const parsedUnitValue = Number(unitValue || 0);
      return {
        category,
        description,
        quantity: parsedQuantity,
        unitValue: parsedUnitValue,
        totalValue: parsedQuantity * parsedUnitValue
      };
    });
  }

  function parseIndicators(): Indicator[] {
    return fromLines(indicatorsText).map((line) => {
      const [indicator = "", goal = "", measurement = ""] = line.split("|").map((item) => item.trim());
      return { indicator, goal, measurement };
    });
  }

  async function saveChanges() {
    setError("");
    setIsSaving(true);
    try {
      await onSave({
        ...form,
        category: form.category.length ? form.category : project.category,
        objectives: { ...form.objectives, specific: fromLines(specificObjectives) },
        activities: parseActivities(),
        timeline: parseTimeline(),
        budget: parseBudget(),
        indicators: parseIndicators(),
        finalDocument: ""
      });
    } catch (event) {
      setError(event instanceof Error ? event.message : "No se pudieron guardar los cambios.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#fffaf0] px-4 py-7">
      <div className="mx-auto max-w-[760px]">
        <section className="rounded-[16px] border border-[#eee6dd] bg-white p-5 shadow-[0_10px_24px_rgba(54,32,20,0.05)]">
          <h1 className="text-sm font-black text-[#35170f]">Resumen del proyecto</h1>
          <div className="mt-4 grid gap-4 text-xs font-semibold text-[#35170f] md:grid-cols-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.08em] text-[#ffad00]"><Folder size={13} /> Proyecto</p>
              <p className="mt-2 line-clamp-2">{professionalProjectTitle(project)}</p>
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
          <button onClick={onCancel} className="flex h-11 items-center gap-2 rounded-full border border-[#eee6dd] bg-white px-5 text-sm font-black text-[#35170f]">
            <X size={16} />
            Cancelar
          </button>
          <button onClick={saveChanges} disabled={isSaving} className="flex h-11 items-center gap-2 rounded-full bg-[#ffad00] px-5 text-sm font-black text-[#35170f] shadow-[0_10px_22px_rgba(255,173,0,0.24)] disabled:opacity-60">
            <Save size={16} />
            {isSaving ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>

        {error && <div className="mt-4 rounded-[14px] border border-[#ee6f47]/30 bg-[#ee6f47]/10 p-3 text-sm font-bold text-[#35170f]">{error}</div>}

        <h2 className="mt-6 text-base font-black text-[#35170f]">Contenido del proyecto</h2>
        <div className="mt-3 space-y-3">
          <Section title="Diagnóstico" icon={<Target size={16} />} accent="#ee6f47" defaultOpen>
            <div className="space-y-4">
              <Field label="Título">
                <input className={inputClass} value={form.title} onChange={(event) => updateForm({ title: event.target.value })} />
              </Field>
              <Field label="Idea">
                <textarea className={inputClass} rows={3} value={form.idea} onChange={(event) => updateForm({ idea: event.target.value })} />
              </Field>
              <Field label="Problema">
                <textarea
                  className={inputClass}
                  rows={4}
                  value={form.problem?.description || ""}
                  onChange={(event) => updateForm({ problem: { ...form.problem, description: event.target.value } })}
                />
              </Field>
              <Field label="Territorio">
                <input
                  className={inputClass}
                  value={form.problem?.territory || ""}
                  onChange={(event) => updateForm({ problem: { ...form.problem, territory: event.target.value } })}
                />
              </Field>
            </div>
          </Section>

          <Section title="Objetivos" icon={<Wand2 size={16} />} accent="#5dbfb0" defaultOpen>
            <div className="space-y-4">
              <Field label="Objetivo general">
                <textarea
                  className={inputClass}
                  rows={3}
                  value={form.objectives?.general || ""}
                  onChange={(event) => updateForm({ objectives: { ...form.objectives, general: event.target.value } })}
                />
              </Field>
              <Field label="Objetivos específicos, uno por línea">
                <textarea className={inputClass} rows={5} value={specificObjectives} onChange={(event) => setSpecificObjectives(event.target.value)} />
              </Field>
            </div>
          </Section>

          <Section title="Actividades" icon={<Sparkles size={16} />} accent="#ffad00" defaultOpen>
            <Field label="Bloques separados por espacio. Primera línea: actividad u objetivo. Líneas siguientes: subactividades">
              <textarea className={inputClass} rows={8} value={activitiesText} onChange={(event) => setActivitiesText(event.target.value)} />
            </Field>
          </Section>

          <Section title="Cronograma" icon={<Timer size={16} />} accent="#5dbfb0">
            <Field label="Una línea por fecha. Ejemplo: Mes 1: Planeación y convocatoria">
              <textarea className={inputClass} rows={6} value={timelineText} onChange={(event) => setTimelineText(event.target.value)} />
            </Field>
          </Section>

          <Section title="Presupuesto" icon={<Wallet size={16} />} accent="#ee6f47">
            <Field label="Una línea por rubro: categoría | descripción | cantidad | valor unitario">
              <textarea className={inputClass} rows={7} value={budgetText} onChange={(event) => setBudgetText(event.target.value)} />
            </Field>
          </Section>

          <Section title="Indicadores" icon={<ListChecks size={16} />} accent="#5dbfb0">
            <Field label="Una línea por indicador: indicador | meta | medición">
              <textarea className={inputClass} rows={6} value={indicatorsText} onChange={(event) => setIndicatorsText(event.target.value)} />
            </Field>
          </Section>
        </div>

        <div className="sticky bottom-0 mt-6 border-t border-[#eee6dd] bg-[#fffaf0]/95 py-4 backdrop-blur">
          <button onClick={saveChanges} disabled={isSaving} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ffad00] px-5 text-sm font-black text-[#35170f] shadow-[0_10px_22px_rgba(255,173,0,0.24)] disabled:opacity-60">
            <Save size={17} />
            {isSaving ? "Guardando cambios..." : "Guardar cambios"}
          </button>
        </div>
      </div>
    </main>
  );
}
