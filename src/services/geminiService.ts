import { STORAGE_KEYS } from "../constants/storageKeys";
import { safeGet, safeSet } from "../utils/storage";

export interface GeminiMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export interface GeminiConfig {
  temperature?: number;
  topP?: number;
  topK?: number;
  maxOutputTokens?: number;
  responseMimeType?: string;
}

export const geminiService = {
  async generateContent(
    prompt: string,
    systemInstruction?: string,
    history: GeminiMessage[] = [],
    config: GeminiConfig = {},
    cacheKey?: string
  ) {
    // Check cache if cacheKey provided
    if (cacheKey) {
      const cached = safeGet<string | null>(cacheKey, null);
      if (cached) return cached;
    }

    try {
      const contents = [...history, { role: "user", parts: [{ text: prompt }] }];
      
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          system_instruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
          generationConfig: config
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Gemini API call failed");
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        throw new Error("Empty response from Gemini");
      }

      // Save to cache if cacheKey provided
      if (cacheKey) {
        safeSet(cacheKey, text);
      }

      return text;
    } catch (error) {
      console.error("geminiService error:", error);
      throw error;
    }
  }
};
