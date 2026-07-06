import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/LogoutButton";

export async function Header({ compact = false }: { compact?: boolean }) {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-[#ded3c4] bg-canvas/90 backdrop-blur">
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 ${compact ? "h-14" : "h-16"}`}>
        <Link href="/" className="flex items-center gap-2 font-semibold text-teal-dark">
          <img src="/brand/progresa-butterfly.svg" alt="" className="h-9 w-9 object-contain" />
          <img src="/brand/progresa-text.svg" alt="Progresa" className="h-[17px] w-auto object-contain" />
        </Link>
        <nav className="flex items-center gap-5 text-sm text-ink/70">
          <Link href="/">Inicio</Link>
          {user && <Link href="/chat">Chat-Bot</Link>}
          {user && <Link href="/projects">Proyectos</Link>}
          {user?.role === "admin" && <Link href="/admin">Admin</Link>}
          {!user && <Link href="/login">Iniciar sesión</Link>}
          {!user && <Link href="/signup">Crear cuenta</Link>}
          {user && <span className="hidden text-ink/55 md:inline">{user.name}</span>}
          {user && <LogoutButton />}
        </nav>
      </div>
    </header>
  );
}
