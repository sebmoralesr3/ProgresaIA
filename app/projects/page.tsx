import Link from "next/link";
import { redirect } from "next/navigation";
import { Bell, ChevronRight, Clock3, Folder, Search, Star } from "lucide-react";
import { DashboardMenu } from "@/components/DashboardMenu";
import { NewProjectButton } from "@/components/NewProjectButton";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { isEmptyDraftProject, professionalProjectIdea, professionalProjectTitle } from "@/lib/projectDisplay";
import Project from "@/models/Project";

type ProjectListItem = {
  _id: string;
  title?: string;
  idea?: string;
  category?: string[];
  progressPercentage?: number;
  status?: string;
  finalDocument?: string;
  ownerName?: string;
  ownerUsername?: string;
  updatedAt?: string;
};

const categoryIcons: Record<string, string> = {
  cultura: "🎨",
  educación: "📚",
  educacion: "📚",
  tecnología: "💻",
  tecnologia: "💻",
  deporte: "⚽",
  medioambiente: "🌿",
  ambiente: "🌿",
  inclusión: "🤝",
  inclusion: "🤝"
};

function initials(name: string) {
  return name.trim().charAt(0).toUpperCase() || "P";
}

function relativeDate(value?: string) {
  if (!value) return "Hace poco";
  const diff = Date.now() - new Date(value).getTime();
  const minutes = Math.max(1, Math.floor(diff / 60000));
  if (minutes < 60) return `Hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Hace ${hours} ${hours === 1 ? "hora" : "horas"}`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
}

function category(project: ProjectListItem) {
  const label = project.category?.[0] || "Desarrollo comunitario";
  const icon = Object.entries(categoryIcons).find(([key]) => label.toLowerCase().includes(key))?.[1] || "💡";
  return { label, icon };
}

function status(project: ProjectListItem) {
  if (project.finalDocument) return { label: "Descargado", className: "bg-[#fff1ec] text-[#f26f4e]" };
  if (project.status === "completed" || (project.progressPercentage || 0) >= 100) {
    return { label: "Completado", className: "bg-[#fff2d9] text-[#ffad00]" };
  }
  return { label: "En progreso", className: "bg-[#e4f5f0] text-[#5dbfb0]" };
}

export default async function ProjectsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  let projects: ProjectListItem[] = [];
  let error = "";
  try {
    await connectToDatabase();
    const filter = user.role === "admin" ? {} : { userId: user.id };
    projects = JSON.parse(JSON.stringify(await Project.find(filter).sort({ updatedAt: -1 }).lean())).filter(
      (project: ProjectListItem) => !isEmptyDraftProject(project)
    );
  } catch (event) {
    error = event instanceof Error ? event.message : "No se pudieron cargar los proyectos.";
  }

  const isAdmin = user.role === "admin";
  const inProgress = projects.filter((project) => status(project).label === "En progreso").length;
  const completed = projects.filter((project) => status(project).label === "Completado").length;

  return (
    <div className="min-h-screen bg-[#fffaf0] text-[#35170f]">
      <header className="sticky top-0 z-20 border-b border-[#eee7df] bg-white/95 backdrop-blur">
        <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex items-center gap-4">
            <DashboardMenu name={user.name} role={user.role} active="projects" />
            <Link href="/" className="hidden items-center gap-2 sm:flex">
              <img src="/brand/progresa-butterfly.svg" alt="" className="h-9 w-9 object-contain" />
              <img src="/brand/progresa-text.svg" alt="Progresa" className="h-[18px] w-auto object-contain" />
            </Link>
            <div className="hidden h-[38px] w-[380px] items-center gap-3 rounded-[14px] border border-[#efe2ce] bg-[#fffaf0] px-4 md:flex">
              <Search size={18} className="text-[#b5a59d]" />
              <span className="text-sm font-semibold text-[#a99790]">Buscar proyectos...</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <Bell size={21} className="text-[#35170f]" />
            <div className="relative">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ffc02a] text-base font-black text-[#2f150d]">
                {initials(user.name)}
              </span>
              {isAdmin && (
                <span className="absolute -bottom-1 -right-2 flex h-6 items-center gap-1 rounded-full border-2 border-white bg-[#35170f] px-2 text-[10px] font-black uppercase tracking-wide text-[#ffcf55]">
                  <Star size={11} fill="currentColor" />
                  Admin
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-8 lg:px-8">
        <section className="relative overflow-hidden rounded-[18px] bg-[#ffd254] px-7 py-8 shadow-[0_10px_24px_rgba(128,86,27,0.08)]">
          <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full bg-white/12" />
          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="text-base font-black text-[#6b4318]">{isAdmin ? "Vista administrativa" : "Mis proyectos"}</p>
              <h1 className="mt-2 text-3xl font-black leading-tight text-[#35170f] md:text-[38px]">Proyectos</h1>
              <p className="mt-2 text-lg font-bold text-[#6b4318]">
                Continúa, revisa y organiza los proyectos creados en Progresa.
              </p>
            </div>
            <NewProjectButton compact />
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { value: projects.length, label: "Proyectos visibles", color: "#ffad00" },
            { value: inProgress, label: "En progreso", color: "#5dbfb0" },
            { value: completed, label: "Completados", color: "#f26f4e" }
          ].map((item) => (
            <div key={item.label} className="rounded-[16px] border border-[#eee6dd] bg-white p-5 shadow-[0_10px_24px_rgba(54,32,20,0.05)]">
              <p className="text-[32px] font-black leading-none" style={{ color: item.color }}>
                {item.value}
              </p>
              <p className="mt-2 text-sm font-black text-[#a18e86]">{item.label}</p>
            </div>
          ))}
        </section>

        {error && <div className="mt-6 rounded-[16px] border border-[#ffad00]/30 bg-[#ffad00]/10 p-4 text-sm font-bold">{error}</div>}

        {!error && projects.length === 0 && (
          <div className="mt-8 grid min-h-[240px] place-items-center rounded-[18px] border border-dashed border-[#e6d9ca] bg-white p-8 text-center">
            <div>
              <p className="text-2xl font-black text-[#35170f]">Aún no hay proyectos con idea</p>
              <p className="mt-2 text-sm font-semibold text-[#9b8982]">Crea uno desde Inspiración para que aparezca aquí.</p>
              <div className="mt-5 flex justify-center">
                <NewProjectButton compact />
              </div>
            </div>
          </div>
        )}

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {projects.map((project) => {
            const currentCategory = category(project);
            const currentStatus = status(project);
            const progress = Math.max(0, Math.min(100, project.progressPercentage || 0));
            return (
              <Link
                key={project._id}
                href={`/chat/${project._id}`}
                className="flex min-h-[220px] flex-col rounded-[18px] border border-[#eee6dd] bg-white p-6 shadow-[0_12px_30px_rgba(54,32,20,0.06)] transition hover:-translate-y-0.5 hover:border-[#ffad00]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#fffaf0] px-3 py-1 text-xs font-black text-[#836c63]">
                    {currentCategory.icon} {currentCategory.label}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${currentStatus.className}`}>{currentStatus.label}</span>
                </div>

                <h2 className="mt-5 line-clamp-2 text-xl font-black leading-tight text-[#35170f]">{professionalProjectTitle(project)}</h2>
                {isAdmin && <p className="mt-2 text-sm font-bold text-[#a18e86]">Cuenta: {project.ownerName || project.ownerUsername || "Sin dueño"}</p>}
                <p className="mt-3 line-clamp-2 text-sm font-semibold leading-6 text-[#8c7972]">{professionalProjectIdea(project)}</p>
                <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-[#b09d96]">
                  <Clock3 size={15} />
                  Modificado {relativeDate(project.updatedAt)}
                </p>

                <div className="mt-auto pt-7">
                  <div className="mb-2 flex items-center justify-between text-sm font-black text-[#9c8b83]">
                    <span>Progreso</span>
                    <span className="text-[#5dbfb0]">{progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#e8f4ef]">
                    <div className="h-full rounded-full bg-[#5dbfb0]" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="mt-7 flex h-[46px] items-center justify-center gap-3 rounded-[14px] bg-[#ffad00] text-sm font-black text-white">
                    Abrir proyecto
                    <ChevronRight size={17} strokeWidth={3} />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}
