import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

export function AuthPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#35170f]">
      <header className="relative z-10 border-b border-[#f0e7d8] bg-white">
        <div className="relative mx-auto flex h-[66px] max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2 text-sm font-extrabold text-[#35170f] md:text-base">
            <ArrowLeft size={20} strokeWidth={2.6} />
            <span>Volver al inicio</span>
          </Link>

          <Link href="/" className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
            <img src="/brand/progresa-butterfly.svg" alt="" className="h-9 w-9 object-contain" />
            <img src="/brand/progresa-text.svg" alt="Progresa" className="h-[18px] w-auto object-contain" />
          </Link>

          <Link href="/login" className="hidden text-sm font-extrabold text-[#5dbfb0] md:block">
            Ya tengo cuenta
          </Link>
        </div>
      </header>

      <main className="relative grid min-h-[calc(100vh-66px)] place-items-center overflow-hidden px-5 py-5 md:py-6">
        <img src="/brand/hero-background.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-white/10" />
        <div className="relative z-10 w-full">{children}</div>
      </main>
    </div>
  );
}
