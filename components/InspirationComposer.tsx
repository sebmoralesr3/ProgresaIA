"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Send } from "lucide-react";

const categoryIdeas: Record<string, string[]> = {
  Cultura: [
    "Quiero crear talleres de fotografía para jóvenes de mi barrio.",
    "Quiero organizar un festival de talentos juveniles para rescatar historias de la comunidad.",
    "Quiero crear un club de muralismo para embellecer espacios públicos del barrio."
  ],
  Educación: [
    "Quiero crear tutorías gratuitas de matemáticas y lectura para niños de mi comunidad.",
    "Quiero organizar un programa de mentorías para estudiantes que están por graduarse.",
    "Quiero crear una biblioteca comunitaria con actividades de lectura los fines de semana."
  ],
  Medioambiente: [
    "Quiero hacer jornadas de reciclaje y educación ambiental en mi barrio.",
    "Quiero crear una huerta comunitaria para enseñar agricultura urbana.",
    "Quiero recuperar un parque con siembra de árboles y limpieza comunitaria."
  ],
  Tecnología: [
    "Quiero enseñar programación básica a jóvenes que no tienen acceso a cursos.",
    "Quiero crear talleres de seguridad digital para estudiantes y familias.",
    "Quiero hacer un laboratorio comunitario para aprender robótica con materiales reciclados."
  ],
  Deporte: [
    "Quiero organizar torneos deportivos para promover convivencia entre jóvenes.",
    "Quiero crear clases gratuitas de entrenamiento funcional para mujeres del barrio.",
    "Quiero formar una escuela deportiva para niños después del colegio."
  ],
  Emprendimiento: [
    "Quiero acompañar a jóvenes emprendedores para que aprendan a vender sus productos.",
    "Quiero crear una feria mensual para emprendimientos locales de mi comunidad.",
    "Quiero enseñar finanzas básicas y marca personal a pequeños negocios del barrio."
  ],
  "Salud mental": [
    "Quiero crear círculos de apoyo emocional para jóvenes universitarios.",
    "Quiero organizar talleres de manejo del estrés para estudiantes.",
    "Quiero crear una campaña comunitaria para hablar de salud mental sin estigmas."
  ],
  "Inclusión social": [
    "Quiero crear actividades de integración para personas mayores y jóvenes del barrio.",
    "Quiero organizar talleres de inclusión para personas con discapacidad.",
    "Quiero crear una red de apoyo para familias migrantes de mi comunidad."
  ]
};

const categories = [
  { label: "Cultura", icon: "🎨" },
  { label: "Educación", icon: "📚" },
  { label: "Medioambiente", icon: "🌿" },
  { label: "Tecnología", icon: "💻" },
  { label: "Deporte", icon: "⚽" },
  { label: "Emprendimiento", icon: "🚀" },
  { label: "Salud mental", icon: "🧠" },
  { label: "Inclusión social", icon: "🤝" }
];

export function InspirationComposer({ initialCategory = "" }: { initialCategory?: string }) {
  const router = useRouter();
  const normalizedInitialCategory = categories.find((category) => category.label.toLowerCase() === initialCategory.toLowerCase())?.label || "";
  const [selectedCategory, setSelectedCategory] = useState(normalizedInitialCategory);
  const [idea, setIdea] = useState(() => (normalizedInitialCategory ? categoryIdeas[normalizedInitialCategory][0] : ""));
  const [ideaIndex, setIdeaIndex] = useState(0);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const count = useMemo(() => idea.length, [idea]);

  function chooseCategory(category: string) {
    const ideas = categoryIdeas[category];
    const nextIndex = selectedCategory === category ? (ideaIndex + 1) % ideas.length : 0;
    setSelectedCategory(category);
    setIdeaIndex(nextIndex);
    setIdea(ideas[nextIndex]);
    setError("");
  }

  async function startConversation() {
    const trimmedIdea = idea.trim();
    if (!trimmedIdea) {
      setError("Escribe una idea o elige una categoría para empezar.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: trimmedIdea, category: selectedCategory })
      });
      const data = await response.json();
      if (response.status === 401) {
        router.push("/login");
        return;
      }
      if (!response.ok) throw new Error(data.error || "No se pudo crear el proyecto.");
      router.push(`/chat/${data.project._id}`);
    } catch (event) {
      setError(event instanceof Error ? event.message : "No se pudo comenzar la conversación.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-[940px]">
      <div className="relative overflow-hidden rounded-[18px] bg-[#ffc83d] px-7 py-10 shadow-[0_12px_28px_rgba(144,95,24,0.08)] md:px-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#ffe184] px-4 py-2 text-sm font-black text-[#35170f]">
          ✨ Asistente IA activo
        </span>
        <h1 className="mt-7 text-4xl font-black leading-tight text-[#35170f] md:text-[52px]">¿Cuál es tu idea?</h1>
        <p className="mt-5 max-w-2xl text-xl font-black leading-8 text-[#6b4318]">
          No necesitas tener todo resuelto. Cuéntanos tu idea y Progresa te ayudará a convertirla en un proyecto.
        </p>
        <span className="absolute right-16 top-12 text-4xl text-white/35">✦</span>
        <span className="absolute bottom-10 right-28 text-2xl text-white/35">✧</span>
      </div>

      <div className="mt-10 overflow-hidden rounded-[18px] border border-[#eee6dd] bg-white shadow-[0_12px_30px_rgba(54,32,20,0.05)]">
        <textarea
          value={idea}
          onChange={(event) => setIdea(event.target.value.slice(0, 500))}
          placeholder="Quiero crear talleres de fotografía para jóvenes de mi barrio..."
          className="min-h-[230px] w-full resize-none bg-white px-8 py-8 text-xl font-semibold leading-8 text-[#35170f] outline-none placeholder:text-[#ad9a93]"
        />
        <div className="flex items-center justify-between border-t border-[#eee6dd] bg-[#fffdf5] px-7 py-4 text-sm font-bold text-[#ad9a93]">
          <button type="button" onClick={() => setIdea("")} className="flex items-center gap-2 transition hover:text-[#35170f]">
            <RefreshCw size={15} />
            Limpiar
          </button>
          <span>{count} / 500</span>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-black text-[#35170f]">
          <span className="text-[#ffad00]">✧</span>
          Inspiración rápida
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.label}
              type="button"
              onClick={() => chooseCategory(category.label)}
              className={`rounded-full border px-5 py-3 text-base font-black transition ${
                selectedCategory === category.label
                  ? "border-[#ffad00] bg-[#fff3c6] text-[#35170f]"
                  : "border-[#e7ded6] bg-white text-[#8c7972] hover:border-[#ffad00]"
              }`}
            >
              {category.icon} {category.label}
            </button>
          ))}
        </div>
        <p className="mt-5 text-base font-semibold text-[#b09d96]">Selecciona una categoría para empezar con una plantilla de idea</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["💡", "Describe la situación que quieres mejorar"],
          ["👥", "Menciona a quién quieres ayudar"],
          ["📍", "Dinos dónde se desarrollaría"]
        ].map(([icon, text]) => (
          <div key={text} className="rounded-[16px] border border-[#eee6dd] bg-white px-6 py-5 text-center text-base font-bold leading-6 text-[#8c7972] shadow-[0_8px_22px_rgba(54,32,20,0.04)]">
            <span className="mr-2">{icon}</span>
            {text}
          </div>
        ))}
      </div>

      {error && <div className="mt-6 rounded-[14px] border border-[#ffad00]/30 bg-[#ffad00]/10 p-4 text-sm font-bold text-[#35170f]">{error}</div>}

      <div className="mt-10 flex flex-col gap-4 md:flex-row">
        <button
          type="button"
          onClick={startConversation}
          disabled={isLoading}
          className="flex h-[64px] flex-1 items-center justify-center gap-3 rounded-full bg-[#ffad00] text-xl font-black text-[#35170f] shadow-[0_16px_32px_rgba(255,173,0,0.24)] transition hover:bg-[#ffbd27] disabled:opacity-60"
        >
          <Send size={23} />
          {isLoading ? "Creando proyecto..." : "Comenzar conversación"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/welcome")}
          className="h-[64px] rounded-full border-2 border-[#e6d9ca] bg-[#fffdf5] px-10 text-lg font-black text-[#8c7972] transition hover:bg-white"
        >
          Cancelar
        </button>
      </div>
    </section>
  );
}
