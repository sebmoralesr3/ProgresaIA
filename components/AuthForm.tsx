"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

type AuthMode = "login" | "signup";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminCode, setShowAdminCode] = useState(false);
  const isLogin = mode === "login";

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!isLogin && password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, adminCode })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo continuar.");
      router.push(isLogin ? "/welcome" : "/signup/success");
      router.refresh();
    } catch (event) {
      setError(event instanceof Error ? event.message : "Ocurrió un error.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className={`mx-auto w-full rounded-[24px] bg-white px-7 py-8 shadow-[0_22px_60px_rgba(86,57,35,0.08)] md:px-12 ${
        isLogin ? "max-w-[500px] md:py-10" : "max-w-[500px] md:py-9"
      }`}
    >
      <div className="mb-6 text-center">
        <h1 className="text-[28px] font-black leading-tight text-[#35170f] md:text-[34px]">
          {isLogin ? "Ingresa a tu cuenta" : "Crea tu cuenta"}
        </h1>
        <p className="mt-3 text-base font-semibold leading-6 text-[#8b756d] md:text-lg">
          {isLogin ? "Tus proyectos te están esperando." : "Empieza a organizar tus ideas para tu comunidad."}
        </p>
      </div>

      <div className="space-y-4">
        {!isLogin && (
          <label className="block">
            <span className="text-sm font-extrabold text-[#35170f] md:text-[15px]">Nombre completo</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 h-[50px] w-full rounded-[16px] border border-[#e2d8d3] bg-white px-5 text-base font-semibold text-[#35170f] outline-none transition placeholder:text-[#a8948d] focus:border-[#5dbfb0]"
              placeholder="Tu nombre y apellido"
              autoComplete="name"
            />
          </label>
        )}
        <label className="block">
          <span className="text-sm font-extrabold text-[#35170f] md:text-[15px]">Correo electrónico</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="mt-2 h-[50px] w-full rounded-[16px] border border-[#e2d8d3] bg-white px-5 text-base font-semibold text-[#35170f] outline-none transition placeholder:text-[#a8948d] focus:border-[#5dbfb0]"
            placeholder="tucorreo@ejemplo.com"
            autoComplete="email"
          />
        </label>
        <label className="block">
          <span className="text-sm font-extrabold text-[#35170f] md:text-[15px]">Contraseña</span>
          <div className="relative mt-2">
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type={showPassword ? "text" : "password"}
              className="h-[50px] w-full rounded-[16px] border border-[#e2d8d3] bg-white px-5 pr-12 text-base font-semibold text-[#35170f] outline-none transition placeholder:text-[#a8948d] focus:border-[#5dbfb0]"
              placeholder="Mínimo 8 caracteres"
              autoComplete={isLogin ? "current-password" : "new-password"}
              minLength={isLogin ? undefined : 8}
            />
            <button
              type="button"
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a8948d]"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </label>
        {isLogin && (
          <label className="block">
            <span className="text-sm font-extrabold text-[#35170f] md:text-[15px]">
              Código Administrador <span className="font-semibold">(llenar solo si aplica)</span>
            </span>
            <div className="relative mt-2">
              <input
                value={adminCode}
                onChange={(event) => setAdminCode(event.target.value)}
                type={showAdminCode ? "text" : "password"}
                className="h-[50px] w-full rounded-[16px] border border-[#e2d8d3] bg-white px-5 pr-12 text-base font-semibold text-[#35170f] outline-none transition placeholder:text-[#a8948d] focus:border-[#5dbfb0]"
                placeholder="Mínimo 8 caracteres"
              />
              <button
                type="button"
                aria-label={showAdminCode ? "Ocultar código" : "Mostrar código"}
                onClick={() => setShowAdminCode((current) => !current)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a8948d]"
              >
                {showAdminCode ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </label>
        )}
        {!isLogin && (
          <label className="block">
            <span className="text-sm font-extrabold text-[#35170f] md:text-[15px]">Confirmar contraseña</span>
            <input
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              type="password"
              className="mt-2 h-[50px] w-full rounded-[16px] border border-[#e2d8d3] bg-white px-5 text-base font-semibold text-[#35170f] outline-none transition placeholder:text-[#a8948d] focus:border-[#5dbfb0]"
              placeholder="Repite tu contraseña"
              autoComplete="new-password"
              minLength={8}
            />
          </label>
        )}
      </div>

      {error && <div className="mt-4 rounded-[14px] border border-[#ffb000]/30 bg-[#ffb000]/10 p-3 text-sm font-semibold text-[#35170f]">{error}</div>}

      <button
        disabled={isLoading}
        className="mt-6 flex h-[54px] w-full items-center justify-center rounded-full bg-[#ffad00] px-6 text-base font-black text-[#170b06] shadow-[0_14px_28px_rgba(255,173,0,0.22)] transition hover:bg-[#ffbd27] disabled:opacity-50"
      >
        {isLoading ? "Cargando..." : isLogin ? "Iniciar Sesión" : "Crear cuenta"}
      </button>

      <div className="my-5 flex items-center gap-3 text-xs font-black uppercase tracking-[0.16em] text-[#b19f98]">
        <span className="h-px flex-1 bg-[#eadfd8]" />
        o
        <span className="h-px flex-1 bg-[#eadfd8]" />
      </div>

      <Link
        href="/api/auth/google"
        className="flex h-[52px] w-full items-center justify-center gap-3 rounded-full border border-[#e2d8d3] bg-white px-6 text-base font-black text-[#35170f] transition hover:border-[#5dbfb0] hover:bg-[#fffaf0]"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38z" />
        </svg>
        {isLogin ? "Continuar con Google" : "Crear cuenta con Google"}
      </Link>

      <p className="mt-5 text-center text-base font-semibold text-[#8b756d]">
        {isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
        <Link className="font-extrabold text-[#7bcabe] underline underline-offset-2" href={isLogin ? "/signup" : "/login"}>
          {isLogin ? "Crea una cuenta" : "Inicia sesión"}
        </Link>
      </p>
    </form>
  );
}
