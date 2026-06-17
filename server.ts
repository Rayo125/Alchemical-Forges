import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Helper to perform local pseudo-random, highly logical, whimsical fusions when Gemini is offline or overloaded
function generateLocalFusion(itemA: string, itemB: string) {
  const rarities = ["Common", "Rare", "Epic", "Legendary"];
  const elements = ["Fire", "Water", "Earth", "Air", "Cosmic", "Chaos", "Aether", "Tech", "Nature", "Shadow", "Divine", "Junk"];
  const categories = ["Weapon", "Armor", "Consumable", "Accessory", "Key Item", "Artifact"];
  
  const trimA = itemA.trim();
  const trimB = itemB.trim();
  
  // Select pseudo-hash-based indices
  const charSum = (trimA + trimB).split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const namePatterns = [
    `The ${trimA} of ${trimB}`,
    `Sizzling ${trimB}-Fused ${trimA}`,
    `Grand Alchemical ${trimA} ${trimB}`,
    `${trimA} of Endless ${trimB}`,
    `The Legendary ${trimA}-${trimB} Hybrid`,
    `Crystalline ${trimA} of ${trimB}`
  ];
  const name = namePatterns[charSum % namePatterns.length];
  const rarity = rarities[charSum % rarities.length];
  const element = elements[charSum % elements.length];
  const category = categories[charSum % categories.length];
  
  const effects = [
    `Grants +${charSum % 25} points of pure, concentrated bewilderment.`,
    `Smells faintly of wet cardboard and ancient wizard dust.`,
    `Has a ${3 + (charSum % 7)}% chance of turning into a completely different potion when shaken.`,
    `Glows with a soft, slightly annoying neon gold light in dark catacombs.`,
    `Allows the user to speak fluent dandelion, though dandelions are notoriously poor conversationalists.`,
    `Increases awkward silence resistance by +${10 + (charSum % 40)}% standard deviation.`,
    `Permits the user to jump exactly 0.5 centimeters higher when nobody is watching.`,
    `Makes hot tea taste slightly more like room-temperature coffee.`
  ];
  const bonusEffect = effects[charSum % effects.length];
  const description = `This curious creation is forged from the unlikely merging of ${trimA} and ${trimB}. When held, it pulses with a mildly suspicious energy and hums a low, off-key campfire tune.`;

  return {
    name,
    description,
    rarity,
    element,
    bonusEffect,
    category,
    isSandbox: true,
  };
}

// Robust recursive/retry wrapper for the Gemini API
async function generateGeminiContentWithRetry(ai: GoogleGenAI, prompt: string, retries = 3, delay = 800): Promise<any> {
  let lastError: any = null;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the Alchemical Forge, a mystical RPG crafting engine. You specialize in hilarious and clever item fusions.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the brand new fused item. Sound like a fantasy RPG item." },
              description: { type: Type.STRING, description: "Exactly 2-sentence description of what it looks like and does in a whimsical, fantasy RPG tone." },
              rarity: { type: Type.STRING, description: "Must be exactly one of: Common, Rare, Epic, Legendary." },
              element: { type: Type.STRING, description: "Must be exactly one of: Fire, Water, Earth, Air, Cosmic, Chaos, Aether, Tech, Nature, Shadow, Divine, Junk" },
              bonusEffect: { type: Type.STRING, description: "A humorous stat bonus or funny passive effect." },
              category: { type: Type.STRING, description: "Must be exactly one of: Weapon, Armor, Consumable, Accessory, Key Item, Artifact" }
            },
            required: ["name", "description", "rarity", "element", "bonusEffect", "category"],
          }
        }
      });
      return response;
    } catch (err: any) {
      lastError = err;
      console.warn(`[Gemini Attempt ${attempt}/${retries} failed]:`, err.message || err);
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, delay * attempt));
      }
    }
  }
  throw lastError;
}

// Alchemy fusion endpoint
app.post("/api/fuse", async (req, res) => {
  try {
    const { itemA, itemB } = req.body;

    if (!itemA || !itemB) {
      return res.status(400).json({ error: "Two ingredients are required for fusion." });
    }

    const ai = getAiClient();

    // Sandbox backup if API key is missing or is the placeholder
    if (!ai) {
      const fallbackResult = generateLocalFusion(itemA, itemB);
      return res.json(fallbackResult);
    }

    const prompt = `You are the Alchemical Forge, a mystical and humorous fantasy RPG alchemical fusion reactor.
Your task is to combine the following two items:
Item A: "${itemA.trim()}"
Item B: "${itemB.trim()}"

Determine what brand-new, fictional, fantasy-themed item is created by fusing these two items. Fusing them must be logical (e.g., combining components, themes, or concepts) but highly whimsical, humorous, and creative.
Provide:
1. The Name of the new item: It must be descriptive and sound like a fantasy RPG item (e.g., "The Searing Spoon of Soup-Scorching" for combining "matchstick" and "spoon"). Keep it creative and awesome!
2. A description of what it looks like and does: exactly two sentences. Tone must be whimsical, witty, and like an RPG item flavor text.
3. Rarity rating: One of 'Common', 'Rare', 'Epic', 'Legendary'.
4. Magical item properties:
   - Elemental type: One of 'Fire', 'Water', 'Earth', 'Air', 'Cosmic', 'Chaos', 'Aether', 'Tech', 'Nature', 'Shadow', 'Divine', 'Junk'.
   - Humorous stats bonus or funny passive effect (e.g. "+15 awkward silence resistance", "10% chance to sneeze bubbles").
   - Item Category: One of 'Weapon', 'Armor', 'Consumable', 'Accessory', 'Key Item', 'Artifact'.`;

    try {
      const response = await generateGeminiContentWithRetry(ai, prompt, 3, 800);
      const dataText = response.text;
      if (!dataText) {
        throw new Error("Received empty response from Gemini API.");
      }

      const fusedItem = JSON.parse(dataText.trim());
      return res.json({
        ...fusedItem,
        isSandbox: false,
      });
    } catch (apiError: any) {
      console.error("Gemini API was unavailable, executing local fusion fallback matrix:", apiError);
      const fallbackResult = generateLocalFusion(itemA, itemB);
      // We flag that we fell back gracefully
      return res.json({
        ...fallbackResult,
        fusedUnderLoad: true
      });
    }
  } catch (error: any) {
    console.error("Critical Alchemy Fusion Error:", error);
    // Fall back completely rather than crashing, ensuring flawless UX
    try {
      const fallbackResult = generateLocalFusion(req.body?.itemA || "Mystery Substance", req.body?.itemB || "Weird Dust");
      return res.json(fallbackResult);
    } catch (fallbackErr) {
      return res.status(500).json({
        error: "The alchemical reaction failed due to unstable ley lines.",
        details: error?.message || String(error)
      });
    }
  }
});

// Wrap startup in an async function to completely avoid top-level await in CommonJS
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind to host 0.0.0.0 and port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server (Alchemical Forge) running on http://localhost:${PORT}`);
  });
}

startServer();
