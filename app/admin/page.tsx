import Link from "next/link";
import { redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Project from "@/models/Project";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");

  await connectToDatabase();
  const [totalProjects, inProgressProjects, completedProjects, recentProjects] = await Promise.all([
    Project.countDocuments({}),
    Project.countDocuments({ status: "in_progress" }),
    Project.countDocuments({ status: "completed" }),
    Project.find({}).sort({ updatedAt: -1 }).limit(20).lean()
  ]);

  const projects = JSON.parse(JSON.stringify(recentProjects));

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-teal-dark">Panel de administración</h1>
          <p className="mt-1 text-ink/65">Vista global de proyectos creados por todas las cuentas.</p>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-[#ded3c4] bg-white/65 p-5">
            <p className="text-sm text-ink/60">Proyectos totales</p>
            <p className="mt-2 text-4xl font-semibold text-teal-dark">{totalProjects}</p>
          </div>
          <div className="rounded-lg border border-[#ded3c4] bg-white/65 p-5">
            <p className="text-sm text-ink/60">En proceso</p>
            <p className="mt-2 text-4xl font-semibold text-orange">{inProgressProjects}</p>
          </div>
          <div className="rounded-lg border border-[#ded3c4] bg-white/65 p-5">
            <p className="text-sm text-ink/60">Completados</p>
            <p className="mt-2 text-4xl font-semibold text-teal">{completedProjects}</p>
          </div>
        </section>

        <section className="mt-8 rounded-lg border border-[#ded3c4] bg-white/65 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-teal-dark">Proyectos recientes</h2>
            <Link href="/projects" className="text-sm font-semibold text-teal-dark">
              Ver todos
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#ded3c4] text-ink/55">
                  <th className="py-3 pr-4">Proyecto</th>
                  <th className="py-3 pr-4">Cuenta</th>
                  <th className="py-3 pr-4">Estado</th>
                  <th className="py-3 pr-4">Avance</th>
                  <th className="py-3 pr-4">Categorías</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project: any) => (
                  <tr key={project._id} className="border-b border-[#eadfce] last:border-0">
                    <td className="py-3 pr-4">
                      <Link className="font-semibold text-teal-dark hover:underline" href={`/chat/${project._id}`}>
                        {project.title || "Proyecto sin título"}
                      </Link>
                      <p className="mt-1 line-clamp-1 text-xs text-ink/55">{project.idea || "Sin idea registrada"}</p>
                    </td>
                    <td className="py-3 pr-4">{project.ownerName || project.ownerUsername || "Sin usuario"}</td>
                    <td className="py-3 pr-4">{project.status}</td>
                    <td className="py-3 pr-4">{project.progressPercentage || 0}%</td>
                    <td className="py-3 pr-4">{project.category?.join(", ") || "Sin clasificar"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
