# Progresa Caribe IA

Aplicación web funcional para guiar a jóvenes líderes en la transformación de ideas comunitarias en proyectos sociales ejecutables, estructurados, guardados en MongoDB y descargables en PDF.

## Requisitos previos

- Node.js 18.17 o superior.
- Una API key de Gemini creada en Google AI Studio.
- Una base de datos MongoDB Atlas o MongoDB local.

## Instalación

```bash
cd progresa-caribe-ai
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`.

## Variables de entorno

Configura `.env.local`:

```bash
GEMINI_API_KEY=tu_api_key_de_gemini
GEMINI_MODEL=gemini-2.5-flash
MONGODB_URI=tu_uri_de_mongodb
NEXT_PUBLIC_APP_NAME=Progresa Caribe IA
```

En producción, agrega las mismas variables en Vercel.

## Probar el flujo

1. Entra a la pantalla inicial.
2. Pulsa `Iniciar mi proyecto`.
3. Responde a Progresa con una idea comunitaria.
4. Continúa las preguntas por etapa.
5. Revisa el panel lateral de avance.
6. Cuando el proyecto esté completo, genera el documento final.
7. Descarga el PDF.

## Arquitectura

El flujo principal es:

Usuario -> API Chat -> Agente Orquestador -> Agentes especializados -> Project State -> RAG -> MongoDB -> Documento final / PDF.

## Módulos principales

- `app/api/chat/route.ts`: recibe `projectId` y `message`, consulta MongoDB, ejecuta el orquestador, guarda mensajes y actualiza el proyecto.
- `lib/agents/orchestrator.ts`: decide qué agente responde y conserva coherencia entre etapas.
- `lib/agents/projectClassifier.ts`: clasifica la idea inicial por categorías, territorio, madurez y necesidad.
- `lib/agents/explorationAgent.ts`: acompaña ideas tempranas con preguntas cálidas.
- `lib/agents/formulationAgent.ts`: estructura problema, objetivos, actividades e indicadores.
- `lib/agents/budgetAgent.ts`: normaliza presupuesto y calcula totales.
- `lib/agents/finalReviewAgent.ts`: arma el documento final.
- `lib/projectState.ts`: valida avance, campos faltantes, estado de etapas y disponibilidad del documento final.
- `lib/rag/knowledgeBase.ts`: base interna inicial con marcos, actividades, aliados, fuentes e indicadores.
- `lib/rag/retriever.ts`: devuelve contexto relevante sin inventar convocatorias reales.
- `models/Project.ts`: modelo Mongoose del proyecto.
- `lib/pdf.tsx`: generación de PDF con `@react-pdf/renderer`.

## Rutas

- `/`: inicio con acción para crear proyecto.
- `/chat/[projectId]`: chat guiado y panel de avance.
- `/projects`: listado de proyectos guardados.
- `/api/projects`: crear y listar proyectos.
- `/api/projects/[id]`: obtener y actualizar proyecto.
- `/api/chat`: conversación multiagente.
- `/api/generate-final-document`: genera el documento final.
- `/api/generate-pdf`: descarga PDF.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. Importa el proyecto en Vercel.
3. Configura `GEMINI_API_KEY`, `GEMINI_MODEL`, `MONGODB_URI` y `NEXT_PUBLIC_APP_NAME`.
4. Despliega.

## Notas

La aplicación requiere `GEMINI_API_KEY` y `MONGODB_URI` para el flujo completo. Si falta alguna variable, las rutas API devuelven errores claros para facilitar la configuración.

## Crear una API key de Gemini

1. Entra a `https://aistudio.google.com/app/apikey`.
2. Inicia sesión con tu cuenta de Google.
3. Crea o selecciona un proyecto de Google Cloud.
4. Pulsa `Create API key`.
5. Copia la clave y guárdala en `.env.local` como `GEMINI_API_KEY`.
6. No pongas la key en el frontend ni la subas a GitHub.
