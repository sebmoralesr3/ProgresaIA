import Link from "next/link";
import { redirect } from "next/navigation";
import { Check } from "lucide-react";
import { AuthPageShell } from "@/components/AuthPageShell";
import { getCurrentUser } from "@/lib/auth";

export default async function SignupSuccessPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <AuthPageShell>
      <section className="mx-auto w-full max-w-[500px] rounded-[24px] bg-white px-8 py-12 text-center shadow-[0_22px_60px_rgba(86,57,35,0.08)] md:px-12 md:py-14">
        <div className="mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-[#5dbfb0] text-white">
          <Check size={36} strokeWidth={2.6} />
        </div>

        <h1 className="mt-8 text-[30px] font-black leading-tight text-[#35170f] md:text-[36px]">¡Cuenta creada!</h1>
        <p className="mx-auto mt-5 max-w-[390px] text-lg font-semibold leading-8 text-[#8b756d]">
          Bienvenido/a a Progresa. Ya puedes empezar a construir tu primer proyecto social.
        </p>

        <Link
          href="/welcome"
          className="mx-auto mt-9 flex h-[54px] w-full max-w-[360px] items-center justify-center rounded-full bg-[#ffad00] px-6 text-base font-black text-[#170b06] shadow-[0_14px_28px_rgba(255,173,0,0.22)] transition hover:bg-[#ffbd27]"
        >
          Iniciar mi primer proyecto →
        </Link>
      </section>
    </AuthPageShell>
  );
}
