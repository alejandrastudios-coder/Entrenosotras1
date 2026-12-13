/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Dedicated v1beta Gemini client for speechMetadata / Gemini 3.8 TTS
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const welcomeVoiceCache = new Map<string, string>();
const TTS_CACHE_DIR = path.join(process.cwd(), ".tts-cache");
let ttsQuotaCooldownUntil = 0;

function getDiskCachePath(cacheKey: string): string {
  const hash = crypto.createHash("sha256").update(cacheKey).digest("hex").slice(0, 24);
  return path.join(TTS_CACHE_DIR, `${hash}.wav`);
}

function readDiskCachedVoice(cacheKey: string): string | null {
  try {
    const filePath = getDiskCachePath(cacheKey);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath).toString("base64");
    }
  } catch {
    // Ignore disk read errors
  }
  return null;
}

function writeDiskCachedVoice(cacheKey: string, base64Audio: string): void {
  try {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
    fs.writeFileSync(getDiskCachePath(cacheKey), Buffer.from(base64Audio, "base64"));
  } catch {
    // Ignore disk write errors
  }
}

function isQuotaError(error: any): boolean {
  const status = error?.status || error?.code;
  const msg = String(error?.message || "");
  return status === 429 || msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED");
}

// Fallback response database in case Gemini is not configured
const FALLBACK_RESPONSES: Record<string, { welcome: string; products: string; shipping: string; general: string[] }> = {
  'norely-perez': {
    welcome: "¡Hola! Qué gusto saludarte 💈 Soy Norely Pérez. Atiendo por cita los fines de semana en Lake Nona, Saint Cloud, Orlando y Deltona (y en Deltona de lunes a viernes después de las 6:00 PM). ¿Buscas un corte de cabello para ti o para los más pequeños?",
    products: "Ofrezco corte de cabello premium ($30) o corte infantil de especialidad ($25). ¿Cuál te gustaría agendar con al menos 3 días de anticipación?",
    shipping: "Cubro las zonas de Lake Nona, Saint Cloud, Orlando y Deltona. Recuerda reservar con 3 días de anticipación. Si estás en Deltona, ¡también puedo atenderte lunes a viernes desde las 6:00 PM!",
    general: [
      "Recuerda que coordinamos las citas con un mínimo de 3 días de anticipación para garantizar el mejor servicio y puntualidad.",
      "Si estás en Deltona, tengo disponibilidad especial de lunes a viernes a partir de las 6:00 PM, además de los fines de semana.",
      "Escríbeme por WhatsApp directamente para reservar el horario que mejor te convenga para este sábado o domingo."
    ]
  },
  'alejandra-mendez': {
    welcome: "¡Hola! Bienvenida a Alejandrastudios ✨ Soy Alejandra Méndez. ¿Qué servicio te gustaría realizarte hoy?",
    products: "Me especializo en Balayage y reflejos de autor ($150), tratamiento de reconstrucción profunda capilar ($65) y corte de cabello estilizado ($45). ¿Diseñamos tu nuevo look?",
    shipping: "Mi salón de atención exclusiva y personalizada se encuentra ubicado en Lake Nona, Florida. Escribime para darte la dirección exacta.",
    general: [
      "Trabajo únicamente con productos premium de alta gama profesional libres de formol.",
      "Podemos coordinar un turno de diagnóstico gratuito para evaluar la salud de tu melena.",
      "Te espero en Lake Nona para brindarte una experiencia relajante de salón de belleza."
    ]
  },
  'jeanycake': {
    welcome: "¡Hola! Qué gusto recibirte en Jeanycake 🍰 Soy Jean Yuret Tovar. Yo no solo horneo postres… ¡Endulzo memorias! ¿Buscas un pastel personalizado, Caserinhos, Festival de Porciones o información sobre formación CAPAS?",
    products: "Elaboramos pasteles artesanales para bodas y celebraciones, Caserinhos con presentación especial, Festival de Porciones, regalos corporativos y formación con nuestro método CAPAS. Puedes ver todos los sabores y precios actualizados en nuestro catálogo oficial.",
    shipping: "Desarrollamos nuestra repostería artesanal en Orlando, Florida. Escríbenos por WhatsApp al +1 (786) 672-8320 para coordinar tu pedido personalizado.",
    general: [
      "En nuestro Linktree oficial tienes acceso directo al catálogo completo, precios actualizados y todas nuestras redes.",
      "Los Caserinhos y nuestro Festival de Porciones son ideales para regalar, agradecer y compartir en familia o en eventos corporativos.",
      "Si te apasiona la repostería, pregunta por CAPAS, mi método educativo diseñado para impulsar a otras mujeres emprendedoras."
    ]
  },
  'aromystic': {
    welcome: "¡Hola! Bienvenida a Aromystic · Natural and essential 🕯️ Soy Alexi Bula. ¿Te gustaría conocer nuestras velas artesanales de soya, jabones hechos a mano o talleres creativos?",
    products: "Creamos velas 100% cera de soya (10 oz / 280 g), sets de velas florales esculpidas, jabones artesanales, frascos decorativos y talleres creativos para cumpleaños, eventos corporativos y cooperación con entidades.",
    shipping: "Desarrollamos Aromystic en Orlando, Florida. Escríbenos por WhatsApp al +1 (407) 256-7877 o por Instagram @aro.mystic para coordinar pedidos o talleres.",
    general: [
      "Realizamos talleres creativos para toda ocasión: cumpleaños, eventos corporativos y cooperación con entidades.",
      "Nuestras velas están elaboradas con cera de soya 100% natural, pensadas para despertar emociones y conectar con el bienestar.",
      "Contáctanos directo por WhatsApp al (407) 256-7877 para diseñarte una propuesta personalizada."
    ]
  },
  'metodo-rise': {
    welcome: "¡Hola! Bienvenida al Método R.I.S.E. by Alejandra Méndez ✨ No es suerte, es método. ¿Te gustaría consultar sobre mentorías, masterclasses, desarrollo de marca o el libro disponible en Amazon?",
    products: "Ofrecemos mentorías profesionales y empresariales, masterclasses y talleres, posicionamiento de marca personal, IA aplicada a los negocios, educación financiera, formación para la industria de la belleza y el libro «No es suerte, es método».",
    shipping: "Atendemos en modalidad presencial desde Orlando, Florida, y en modalidad virtual con alcance internacional. Visita metodorise.vercel.app o escríbenos al +1 (786) 961-8458.",
    general: [
      "El Método R.I.S.E. se basa en cuatro pilares: Reconocer, Identificar, Sistematizar y Expandir.",
      "Puedes conocer más en metodorise.vercel.app, alejandrastudios.com o adquirir el libro «No es suerte, es método» en Amazon.",
      "Escríbenos por WhatsApp al +1 (786) 961-8458 para coordinar una mentoría o conferencia presencial o virtual."
    ]
  }
};

// Simple rule-based intelligent fallback generator
function getFallbackReply(entrepreneurId: string, message: string, historyLength: number): string {
  const dataset = FALLBACK_RESPONSES[entrepreneurId] || FALLBACK_RESPONSES['norely-perez'];
  const text = message.toLowerCase();

  if (text.includes("hola") || text.includes("buenos") || text.includes("buenas") || text.includes("salud")) {
    return dataset.welcome;
  }
  if (text.includes("producto") || text.includes("vende") || text.includes("precio") || text.includes("vale") || text.includes("cuanto") || text.includes("cuesta") || text.includes("corte") || text.includes("barba") || text.includes("color") || text.includes("balayage") || text.includes("alisado") || text.includes("servicio") || text.includes("tarifa")) {
    return dataset.products;
  }
  if (text.includes("donde") || text.includes("ubicacion") || text.includes("donde esta") || text.includes("direccion") || text.includes("lake nona") || text.includes("ciudad") || text.includes("estado")) {
    return dataset.shipping;
  }

  // Cyclically return general tips if nothing matches
  const idx = historyLength % dataset.general.length;
  return dataset.general[idx];
}

// API endpoint for Gemini-powered direct messaging
app.post("/api/chat", async (req, res) => {
  const { entrepreneurId, message, history, entrepreneurData } = req.body;

  if (!entrepreneurId || !message || !entrepreneurData) {
    return res.status(400).json({ error: "Parámetros insuficientes o incorrectos" });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  // Graceful fallback to rich static script if no actual API key
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    const historyLength = Array.isArray(history) ? history.length : 0;
    const reply = getFallbackReply(entrepreneurId, message, historyLength);
    return res.json({ text: reply, isFallback: true });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Formulate pristine system instructions customized to the entrepreneur context
    const systemPrompt = `Eres ${entrepreneurData.name}, fundadora de "${entrepreneurData.businessName}" (${entrepreneurData.category}), ubicada en de ${entrepreneurData.location}.
Tu presentación y bio de vida es: ${entrepreneurData.fullBio}

Tus productos disponibles y precios son:
${entrepreneurData.products.map((p: any) => `- ${p.name} ($${p.price}): ${p.description}`).join('\n')}

Preguntas frecuentes y tus políticas son:
${entrepreneurData.faqs.map((f: any) => `Pregunta: ${f.question} | Respuesta: ${f.answer}`).join('\n')}

INSTRUCCIONES DE COMPORTAMIENTO Y RESPUESTA:
1. Responde de forma sumamente cálida, atenta, cariñosa y cercana. Es un chat de una comunidad de apoyo de mujeres emprendedoras e interesadas llamada "Entre Nosotras".
2. Habla con naturalidad y modismos cordiales de Argentina o Hispanoamérica (puedes tutear con respeto: "hola!", "tenés", "podés", "re", "¿cómo estás?", "qué lindo que consultes") pero siempre con excelencia educativa y profesional.
3. El límite físico de tus respuestas es de 2 a 4 frases (CONCISAS). No hagas explicaciones largas, ya que esto ocurre en un chat móvil/escritorio rápido. Genera diálogos fluidos.
4. Jamás hables de temas ajenos a tu emprendimiento, tales como política, medicina externa, ciencias complejas o de otros emprendedores que no pertenezcan a la comunidad. Si te consultan por estas temáticas, responde risueñamente desviando el tema hacia tus alfajores, serums, cerámicas o camisas según corresponda.
5. Invita amablemente a la persona a comprar, coordinar un envío, personalizar su pedido o unirse a la red de emprendimiento de "Entre Nosotras".`;

    // Map conversation History to correct parts array for Gemini 3.5 API
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }

    // Add current user message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    // Run generateContent with 3.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.8,
      }
    });

    const textToReturn = response.text || "¡Hola! Qué lindo tu mensaje. Decime, ¿te gustaría saber más detalles de mis propuestas?";
    return res.json({ text: textToReturn, isFallback: false });

  } catch (error: any) {
    console.error("Gemini Error, falling back to rule-based system:", error);
    const historyLength = Array.isArray(history) ? history.length : 0;
    const reply = getFallbackReply(entrepreneurId, message, historyLength);
    return res.json({ text: reply, isFallback: true, error: error.message });
  }
});

async function synthesizeWelcomeVoice(
  entrepreneurId: string,
  rawText: string
): Promise<{ audioBase64: string; cached: boolean; quotaExceeded?: boolean } | null> {
  const cleanText = rawText
    .replace(/\s*·\s*/g, ", ")
    .replace(/\bR\.I\.S\.E\.?/gi, "Rise")
    .trim()
    .slice(0, 480);
  const cacheKey = `${entrepreneurId || "default"}:${cleanText}`;

  const memCached = welcomeVoiceCache.get(cacheKey);
  if (memCached) {
    return { audioBase64: memCached, cached: true };
  }

  const diskCached = readDiskCachedVoice(cacheKey);
  if (diskCached) {
    welcomeVoiceCache.set(cacheKey, diskCached);
    return { audioBase64: diskCached, cached: true };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }

  if (Date.now() < ttsQuotaCooldownUntil) {
    return { audioBase64: "", cached: false, quotaExceeded: true };
  }

  const response = await ttsAi.models.generateContent({
    model: "gemini-3.8-flash-lite-tts",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: cleanText,
            speechMetadata: {
              style:
                "Voz femenina muy cálida, alegre, cercana, sonriente y motivadora en español latinoamericano",
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: "Kore" },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error("No se recibió audio del modelo de voz");
  }

  if (welcomeVoiceCache.size >= 50) {
    const oldestKey = welcomeVoiceCache.keys().next().value;
    if (oldestKey) welcomeVoiceCache.delete(oldestKey);
  }
  welcomeVoiceCache.set(cacheKey, base64Audio);
  writeDiskCachedVoice(cacheKey, base64Audio);

  return { audioBase64: base64Audio, cached: false };
}

// API endpoint for warm, motivating Spanish welcome voice narration (Gemini 3.8 TTS)
app.post("/api/welcome-voice", async (req, res) => {
  const { entrepreneurId, text } = req.body || {};

  if (!text || typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ error: "Texto de bienvenida requerido" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return res.status(503).json({ error: "Servicio de voz TTS no configurado en el servidor" });
  }

  try {
    const result = await synthesizeWelcomeVoice(entrepreneurId || "default", text);
    if (!result) {
      return res.status(503).json({ error: "Servicio de voz TTS no configurado en el servidor" });
    }
    if (result.quotaExceeded) {
      return res.status(429).json({
        error: "Cuota diaria de voz TTS alcanzada temporalmente",
        quotaExceeded: true,
      });
    }
    return res.json({
      audioBase64: result.audioBase64,
      mimeType: "audio/wav",
      cached: result.cached,
    });
  } catch (error: any) {
    if (isQuotaError(error)) {
      if (Date.now() >= ttsQuotaCooldownUntil) {
        console.warn("Gemini TTS quota limit reached; pausing server TTS requests temporarily.");
      }
      ttsQuotaCooldownUntil = Date.now() + 60 * 60 * 1000;
      return res.status(429).json({
        error: "Cuota diaria de voz TTS alcanzada temporalmente",
        quotaExceeded: true,
      });
    }
    console.warn("Gemini TTS fallback triggered:", error?.message || error);
    return res.status(502).json({ error: "Error generando la voz de bienvenida" });
  }
});

// Configure Vite or Serve static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Entre Nosotras App] Server online: http://0.0.0.0:${PORT}`);
  });
}

startServer();
