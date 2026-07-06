"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronRight, CircleHelp, Folder, Grid2X2, Megaphone, Menu, ShieldCheck, Sparkles, Star, X } from "lucide-react";

function initials(name: string) {
  return name.trim().charAt(0).toUpperCase() || "P";
}

export function DashboardMenu({ name, role = "user", active = "dashboard" }: { name: string; role?: "user" | "admin"; active?: "dashboard" | "projects" | "inspiration" | "admin" }) {
  const [isOpen, setIsOpen] = useState(false);
  const isAdmin = role === "admin";
  const nav = [
    { label: "Dashboard", icon: Grid2X2, active: active === "dashboard", href: "/welcome" },
    { label: "Mis proyectos", icon: Folder, active: active === "projects", href: "/projects" },
    ...(isAdmin ? [{ label: "Admin", icon: ShieldCheck, active: active === "admin", href: "/admin" }] : []),
    { label: "Inspiración", icon: Sparkles, active: active === "inspiration", href: "/inspiracion" },
    { label: "Recursos", icon: CircleHelp, active: false, href: "#" },
    { label: "Convocatorias", icon: Megaphone, active: false, href: "#" }
  ];

  const overlay = (
    <div className={`fixed left-0 top-0 z-[9999] h-[100dvh] w-[100vw] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
      <button
        type="button"
        aria-label="Cerrar menú"
        onClick={() => setIsOpen(false)}
        className={`absolute left-0 top-0 h-[100dvh] w-[100vw] bg-black/60 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        className={`absolute left-0 top-0 flex h-[100dvh] w-[258px] max-w-[82vw] flex-col border-r border-[#eee7df] bg-white shadow-[18px_0_40px_rgba(54,32,20,0.12)] transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#eee7df] px-5">
          <Link href="/" className="flex min-w-0 items-center gap-2" onClick={() => setIsOpen(false)}>
            <img src="/brand/progresa-butterfly.svg" alt="" className="h-9 w-9 shrink-0 object-contain" />
            <img src="/brand/progresa-text.svg" alt="Progresa" className="h-[18px] w-auto max-w-[128px] object-contain" />
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar menú"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#9b8982] transition hover:bg-[#fff8e6]"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-3 px-4 py-7">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex h-[42px] items-center gap-4 rounded-[14px] px-4 text-[15px] font-black ${
                  item.active ? "bg-[#ffad00] text-[#2f150d]" : "text-[#8c7972] hover:bg-[#fff8e6]"
                }`}
              >
                <Icon size={20} strokeWidth={2.4} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/projects" onClick={() => setIsOpen(false)} className="flex items-center gap-3 border-t border-[#eee7df] px-6 py-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#ffc02a] text-lg font-black text-[#2f150d]">
            {initials(name)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <span className="block truncate text-base font-black text-[#35170f]">{name}</span>
              {isAdmin && <Star size={15} className="shrink-0 text-[#ffad00]" fill="currentColor" />}
            </span>
            <span className="block text-sm font-semibold text-[#9b8982]">{isAdmin ? "Cuenta admin" : "Mi cuenta"}</span>
          </span>
          <ChevronRight size={20} className="text-[#c7bab3]" />
        </Link>
      </aside>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú"
        className="grid h-10 w-10 place-items-center rounded-full text-[#35170f] transition hover:bg-[#fff8e6]"
      >
        <Menu size={23} strokeWidth={2.6} />
      </button>
      {typeof document !== "undefined" ? createPortal(overlay, document.body) : null}
    </>
  );
}
