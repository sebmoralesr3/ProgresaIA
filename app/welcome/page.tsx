import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Bell,
  ChevronRight,
  Clock3,
  Folder,
  Search,
  Sparkles,
  Star
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Project from "@/models/Project";
import { NewProjectButton } from "@/components/NewProjectButton";
import { DashboardMenu } from "@/components/DashboardMenu";
import { isEmptyDraftProject, professionalProjectTitle } from "@/lib/projectDisplay";

const inspiration = [
  { label: "Cultura", icon: "🎨" },
  { label: "Educación", icon: "📚" },
  { label: "Tecnología", icon: "💻" },
  { label: "Deporte", icon: "⚽" },
  { label: "Medioambiente", icon: "🌿" },
  { label: "Inclusión social", icon: "🤝" }
];

const categoryIcons: Record<string, string> = {
  cultura: "🎨",
  educación: "📚",
  educacion: "📚",
  tecnología: "💻",
  tecnologia: "💻",
  deporte: "⚽",
  medioambiente: "🌿",
  ambiente: "🌿",
  "salud mental": "🧠",
  salud: "🧠",
  inclusión: "🤝",
  inclusion: "🤝"
};

type DashboardProject = {
  _id: string;
  title?: string;
  idea?: string;
  status?: string;
  progressPercentage?: number;
  category?: string[];
  finalDocument?: string;
  updatedAt?: string;
};

function initials(name: string) {
  return name.trim().charAt(0).toUpperCase() || "P";
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "¡Buenos días";
  if (hour < 18) return "¡Buenas tardes";
  return "¡Buenas noches";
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
  if (days < 7) return `Hace ${days} días`;
  return "Hace 1 semana";
}

function projectCategory(project: DashboardProject) {
  const firstCategory = project.category?.[0] || "Cultura";
  const key = firstCategory.toLowerCase();
  const icon = Object.entries(categoryIcons).find(([name]) => key.includes(name))?.[1] || "💡";
  return { label: firstCategory, icon };
}

function projectState(project: DashboardProject) {
  if (project.finalDocument) return { label: "Descargado", className: "bg-[#fff1ec] text-[#f26f4e]" };
  if (project.status === "completed" || (project.progressPercentage || 0) >= 100) {
    return { label: "Completado", className: "bg-[#fff2d9] text-[#ffad00]" };
  }
  return { label: "En progreso", className: "bg-[#e4f5f0] text-[#5dbfb0]" };
}

function ProjectCard({ project }: { project: DashboardProject }) {
  const category = projectCategory(project);
  const state = projectState(project);
  const progress = Math.max(0, Math.min(100, project.progressPercentage || 0));

  return (
    <Link
      href={`/chat/${project._id}`}
      className="flex min-h-[210px] flex-col rounded-[18px] border border-[#eee6dd] bg-white p-5 shadow-[0_12px_30px_rgba(54,32,20,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(54,32,20,0.09)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[#fffaf0] px-3 py-1 text-xs font-black text-[#836c63]">
          {category.icon} {category.label}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${state.className}`}>{state.label}</span>
      </div>
      <h2 className="mt-7 line-clamp-2 text-lg font-black leading-tight text-[#35170f]">
        {professionalProjectTitle(project)}
      </h2>
      <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-[#b09d96]">
        <Clock3 size={15} />
        Modificado {relativeDate(project.updatedAt)}
      </p>
      <div className="mt-auto pt-6">
        {progress > 0 && (
          <div className="mb-5">
          <div className="mb-2 flex items-center justify-between text-sm font-black text-[#9c8b83]">
            <span>Progreso</span>
            <span className="text-[#5dbfb0]">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#e8f4ef]">
            <div className="h-full rounded-full bg-[#5dbfb0]" style={{ width: `${progress}%` }} />
          </div>
          </div>
        )}
        <span className="flex h-[46px] items-center justify-center gap-3 rounded-[14px] bg-[#ffad00] text-sm font-black text-white">
          Abrir proyecto
          <ChevronRight size={17} strokeWidth={3} />
        </span>
      </div>
    </Link>
  );
}

export default async function WelcomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  let allProjects: DashboardProject[] = [];
  try {
    await connectToDatabase();
    const filter = user.role === "admin" ? {} : { userId: user.id };
    allProjects = JSON.parse(JSON.stringify(await Project.find(filter).sort({ updatedAt: -1 }).lean()));
    allProjects = allProjects.filter((project) => !isEmptyDraftProject(project));
  } catch {
    allProjects = [];
  }

  const projects = allProjects.slice(0, 4);
  const total = allProjects.length;
  const completed = allProjects.filter((project) => project.status === "completed" || (project.progressPercentage || 0) >= 100).length;
  const downloaded = allProjects.filter((project) => project.finalDocument).length;
  const inProgress = allProjects.filter((project) => !project.finalDocument && project.status !== "completed" && (project.progressPercentage || 0) < 100).length;
  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-[#fffaf0] text-[#35170f]">
      <header className="sticky top-0 z-20 border-b border-[#eee7df] bg-white/95 backdrop-blur">
        <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex items-center gap-4">
            <DashboardMenu name={user.name} role={user.role} />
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
            <div className="relative">
              <Bell size={21} className="text-[#35170f]" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#f26f4e]" />
            </div>
            <div className="relative">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ffc02a] text-base font-black text-[#2f150d]">
                {initials(user.name)}
              </span>
              {isAdmin && (
                <span className="absolute -bottom-1 -right-2 flex h-6 items-center gap-1 rounded-full border-2 border-white bg-[#35170f] px-2 text-[10px] font-black uppercase tracking-wide text-[#ffcf55] shadow-sm">
                  <Star size={11} fill="currentColor" />
                  Admin
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>
        <div className="mx-auto max-w-[1180px] px-5 py-8 lg:px-8">
          <section className="relative overflow-hidden rounded-[18px] bg-[#ffd254] px-7 py-9 shadow-[0_10px_24px_rgba(128,86,27,0.08)]">
            <div className="absolute -right-4 -top-10 h-44 w-44 rounded-full bg-white/12" />
            <div className="absolute bottom-[-48px] right-20 h-28 w-28 rounded-full bg-white/12" />
            <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="text-base font-black text-[#6b4318]">
                  {greeting()}, {user.name}! 👋
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-black leading-tight text-[#35170f] md:text-[36px]">Hola, {user.name}</h1>
                  {isAdmin && (
                    <span className="flex items-center gap-2 rounded-full bg-white/45 px-3 py-1.5 text-xs font-black uppercase tracking-wide text-[#6b4318]">
                      <Star size={14} className="text-[#6b4318]" fill="currentColor" />
                      Administrador
                    </span>
                  )}
                </div>
                <p className="mt-3 text-lg font-black text-[#6b4318]">¿Qué proyecto quieres hacer realidad hoy?</p>
              </div>
              <div className="flex items-center gap-3 text-base font-black text-[#6b4318]">
                <Folder size={22} />
                {total} proyectos activos
              </div>
            </div>
          </section>

          <section className="mt-9 grid gap-6 xl:grid-cols-[360px_1fr]">
            <NewProjectButton />

            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-center text-xl font-black text-[#35170f] md:text-2xl">Proyectos recientes</h2>
                <Link href="/projects" className="flex items-center gap-2 text-sm font-black text-[#5dbfb0]">
                  Ver todos
                  <ChevronRight size={16} strokeWidth={3} />
                </Link>
              </div>
              {projects.length === 0 ? (
                <div className="grid min-h-[210px] place-items-center rounded-[18px] border border-dashed border-[#e6d9ca] bg-white p-8 text-center">
                  <div>
                    <p className="text-xl font-black text-[#35170f]">Aún no tienes proyectos recientes</p>
                    <p className="mt-2 text-sm font-semibold text-[#9b8982]">Empieza uno nuevo y aparecerá aquí.</p>
                    <div className="mt-5 flex justify-center">
                      <NewProjectButton compact />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {projects.map((project) => (
                    <ProjectCard key={project._id} project={project} />
                  ))}
                </div>
              )}
            </div>
          </section>

          <section id="inspiracion" className="mt-12">
            <h2 className="flex items-center gap-2 text-xl font-black text-[#35170f]">
              <Sparkles size={20} className="text-[#ffad00]" />
              ¿Necesitas inspiración?
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
              {inspiration.map((item) => (
                <Link
                  key={item.label}
                  href={`/inspiracion?categoria=${encodeURIComponent(item.label)}`}
                  className="rounded-[16px] border border-[#eee6dd] bg-white px-4 py-6 text-center shadow-[0_10px_24px_rgba(54,32,20,0.05)] transition hover:-translate-y-0.5 hover:border-[#ffad00]"
                >
                  <div className="text-3xl">{item.icon}</div>
                  <p className="mt-3 text-sm font-black text-[#35170f]">{item.label}</p>
                </Link>
              ))}
            </div>
            <p className="mt-7 text-center text-base font-semibold text-[#b09d96]">Explora ideas de proyectos en cada categoría</p>
          </section>

          <section className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              { value: total, label: "Proyectos totales", color: "#ffad00" },
              { value: inProgress, label: "En progreso", color: "#5dbfb0" },
              { value: completed, label: "Completados", color: "#f26f4e" },
              { value: downloaded, label: "Descargados", color: "#ffad00" }
            ].map((item) => (
              <div key={item.label} className="rounded-[16px] border border-[#eee6dd] bg-white p-6 shadow-[0_10px_24px_rgba(54,32,20,0.05)]">
                <p className="text-[34px] font-black leading-none" style={{ color: item.color }}>
                  {item.value}
                </p>
                <p className="mt-3 text-sm font-black text-[#a18e86]">{item.label}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
