export const knowledgeBase = {
  frameworks: [
    {
      name: "Marco Lógico",
      use: "Ordena problema, objetivo general, objetivos específicos, actividades, indicadores y supuestos."
    },
    {
      name: "Teoría del Cambio",
      use: "Conecta actividades con resultados esperados e impacto social a mediano plazo."
    },
    {
      name: "MGA",
      use: "Ayuda a formular proyectos públicos con problema, población, alternativas, costos e indicadores."
    },
    {
      name: "Enfoque diferencial",
      use: "Reconoce edad, género, etnia, discapacidad, ruralidad y otras condiciones de la población."
    },
    {
      name: "Enfoque territorial",
      use: "Ajusta el proyecto a recursos, cultura, riesgos y oportunidades del territorio."
    }
  ],
  categories: {
    Cultura: {
      activities: ["talleres artísticos", "laboratorios de memoria", "muestras comunitarias"],
      indicators: ["jóvenes participantes", "eventos culturales realizados", "productos artísticos creados"],
      budgetRange: "COP 8 a 35 millones"
    },
    Educación: {
      activities: ["clubes de aprendizaje", "tutorías", "recursos pedagógicos abiertos"],
      indicators: ["sesiones realizadas", "estudiantes acompañados", "mejora de asistencia"],
      budgetRange: "COP 6 a 30 millones"
    },
    Medioambiente: {
      activities: ["jornadas de limpieza", "huertas comunitarias", "educación ambiental"],
      indicators: ["zonas intervenidas", "personas sensibilizadas", "residuos recolectados"],
      budgetRange: "COP 8 a 40 millones"
    },
    Tecnología: {
      activities: ["bootcamps", "prototipado", "alfabetización digital"],
      indicators: ["personas formadas", "prototipos creados", "horas de formación"],
      budgetRange: "COP 12 a 60 millones"
    },
    "Salud mental": {
      activities: ["círculos de escucha", "rutas de apoyo", "campañas de cuidado emocional"],
      indicators: ["jóvenes orientados", "sesiones psicoeducativas", "rutas activadas"],
      budgetRange: "COP 10 a 45 millones"
    },
    "Liderazgo juvenil": {
      activities: ["escuela de liderazgo", "acciones comunitarias", "mentorías"],
      indicators: ["líderes formados", "iniciativas implementadas", "alianzas creadas"],
      budgetRange: "COP 8 a 35 millones"
    }
  },
  territories: {
    Caribe: {
      allies: ["instituciones educativas", "casas de cultura", "juntas de acción comunal", "alcaldías municipales"],
      fundingSources: ["convocatorias públicas locales", "programas de juventud", "responsabilidad social empresarial", "cooperación internacional"]
    },
    "Barranquilla": {
      allies: ["Secretaría de Cultura", "Secretaría de Educación", "universidades", "colectivos juveniles"],
      fundingSources: ["convocatorias distritales", "fundaciones empresariales", "presupuestos participativos"]
    },
    "Cartagena": {
      allies: ["instituciones educativas", "organizaciones barriales", "centros culturales", "universidades"],
      fundingSources: ["cooperación cultural", "fondos de juventud", "alianzas con sector turismo"]
    }
  },
  similarProjects: [
    {
      type: "Cultura",
      territory: "Caribe",
      summary: "Escuela comunitaria de danza y narrativas locales para jóvenes."
    },
    {
      type: "Medioambiente",
      territory: "Caribe",
      summary: "Red juvenil de recuperación de espacios públicos y educación ambiental."
    },
    {
      type: "Tecnología",
      territory: "Caribe",
      summary: "Laboratorio de habilidades digitales para resolver retos del barrio."
    }
  ]
};
