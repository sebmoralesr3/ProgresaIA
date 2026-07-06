import Link from "next/link";
import { redirect } from "next/navigation";
import { Bell, Search, Star } from "lucide-react";
import { DashboardMenu } from "@/components/DashboardMenu";
import { InspirationComposer } from "@/components/InspirationComposer";
import { getCurrentUser } from "@/lib/auth";

function initials(name: string) {
  return name.trim().charAt(0).toUpperCase() || "P";
}

export default async function InspirationPage({ searchParams }: { searchParams?: { categoria?: string } }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-[#fffaf0] text-[#35170f]">
      <header className="sticky top-0 z-20 border-b border-[#eee7df] bg-white/95 backdrop-blur">
        <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex items-center gap-4">
            <DashboardMenu name={user.name} role={user.role} active="inspiration" />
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

      <main className="px-5 py-10 lg:px-8">
        <InspirationComposer initialCategory={searchParams?.categoria || ""} />
      </main>
    </div>
  );
}
