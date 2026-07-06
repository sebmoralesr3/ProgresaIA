"use client";

import { useRouter } from "next/navigation";
import { ChevronRight, Plus } from "lucide-react";

export function NewProjectButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();

  function createProject() {
    router.push("/inspiracion");
  }

  if (compact) {
    return (
      <button
        onClick={createProject}
        className="flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#fff3c6] px-6 text-sm font-black text-[#3b1a11] transition hover:bg-white disabled:opacity-60"
      >
        Comenzar ahora
        <ChevronRight size={17} strokeWidth={3} />
      </button>
    );
  }

  return (
    <button
      onClick={createProject}
      className="group flex h-full min-h-[284px] w-full flex-col items-start justify-center rounded-[18px] bg-[#8ed0bd] p-9 text-left shadow-[0_14px_34px_rgba(65,43,30,0.08)] transition hover:bg-[#81c9b5] disabled:opacity-60"
    >
      <span className="grid h-[66px] w-[66px] place-items-center rounded-[18px] bg-[#6bb6a5] text-[#36170f]">
        <Plus size={32} strokeWidth={3} />
      </span>
      <span className="mt-7 block text-[28px] font-black leading-tight text-[#36170f]">Nuevo proyecto</span>
      <span className="mt-3 max-w-[250px] text-lg font-bold leading-7 text-[#4f5c4d]">
        Cuéntale tu idea al asistente IA y tendrás un proyecto organizado en minutos.
      </span>
      <span className="mt-7 flex h-[48px] items-center gap-3 rounded-full bg-[#fff3c6] px-7 text-base font-black text-[#3b1a11]">
        Comenzar ahora
        <ChevronRight size={18} strokeWidth={3} />
      </span>
    </button>
  );
}
