"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button onClick={logout} className="flex items-center gap-1 text-sm text-ink/70 hover:text-teal-dark">
      <LogOut size={16} />
      Salir
    </button>
  );
}
