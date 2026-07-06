type GeminiMessage = {
  role: "system" | "user";
  content: string;
};

type GeminiGenerateOptions = {
  model?: string;
  temperature?: number;
  messages: GeminiMessage[];
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    message?: string;
  };
};

const DEFAULT_GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function uniqueModels(model?: string) {
  return [model, ...DEFAULT_GEMINI_MODELS].filter((item, index, list): item is string => Boolean(item) && list.indexOf(item) === index);
}

export async function generateGeminiJson({
  model = "gemini-2.5-flash",
  temperature = 0.35,
  messages
}: GeminiGenerateOptions) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    throw new Error("Falta GEMINI_API_KEY. Configura la variable en .env.local.");
  }

  const systemInstruction = messages
    .filter((message) => message.role === "system")
    .map((message) => message.content)
    .join("\n\n");

  const userText = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content)
    .join("\n\n");

  let lastError = "Gemini no pudo generar la respuesta.";

  for (const candidateModel of uniqueModels(model)) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${candidateModel}:generateContent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          },
          contents: [
            {
              role: "user",
              parts: [{ text: userText }]
            }
          ],
          generationConfig: {
            temperature,
            responseMimeType: "application/json"
          }
        })
      });

      const data = (await response.json()) as GeminiResponse;

      if (response.ok) {
        const text = data.candidates?.[0]?.content?.parts?.find((part) => part.text)?.text;
        if (!text) throw new Error("Gemini no devolvió contenido.");
        return text;
      }

      lastError = data.error?.message || lastError;
      if (!RETRYABLE_STATUS.has(response.status)) break;
      await sleep(600 * (attempt + 1));
    }
  }

  throw new Error(`Gemini está temporalmente saturado o no disponible. Detalle: ${lastError}`);
}
