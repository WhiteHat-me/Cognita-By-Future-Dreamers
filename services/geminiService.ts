import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DictionaryData } from "../types";

const apiKey = process.env.API_KEY;
// Use gemini-3-flash-preview for fast, structured responses
const ai = new GoogleGenAI({ apiKey });

const dictionarySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    word: { type: Type.STRING, description: "The word being defined, capitalized." },
    phonetic: { type: Type.STRING, description: "The phonetic pronunciation, e.g., /wɜːrd/." },
    definition: { type: Type.STRING, description: "A clear, concise definition in English." },
    banglaTranslation: { type: Type.STRING, description: "The direct translation of the word in Bangla script." },
    banglaSynonyms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 synonyms in Bangla.",
    },
    englishSynonyms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 synonyms in English.",
    },
    origin: { type: Type.STRING, description: "A brief etymology or origin story of the word." },
    examples: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2-3 analogy-style or illustrative sentences using the word.",
    },
  },
  required: ["word", "phonetic", "definition", "banglaTranslation", "banglaSynonyms", "englishSynonyms", "origin", "examples"],
};

export const fetchWordData = async (word: string): Promise<DictionaryData | null> => {
  try {
    const model = "gemini-3-flash-preview"; 
    const response = await ai.models.generateContent({
      model,
      contents: `Provide a dictionary entry for the word "${word}". If the word is misspelled, correct it and provide the definition for the corrected word. If the word does not exist or is nonsensical, return null.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: dictionarySchema,
        systemInstruction: "You are a helpful, sophisticated dictionary assistant. You provide accurate definitions, translations into Bangla, and etymology. Tone: Academic yet accessible.",
      },
    });

    const text = response.text;
    if (!text) return null;

    try {
      const data = JSON.parse(text) as DictionaryData;
      return data;
    } catch (parseError) {
      console.error("Failed to parse Gemini response", parseError);
      return null;
    }
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
};

export const fetchRandomWord = async (): Promise<string> => {
  try {
     const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a single interesting, sophisticated English word. Return ONLY the word as a raw string.",
    });
    return response.text?.trim() || "Serendipity";
  } catch (e) {
    return "Ephemeral"; // Fallback
  }
}
