import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Ensure API Key is available
const apiKey = process.env.API_KEY || '';

// Initialize the client only if the key is present to avoid runtime errors on empty keys during dev
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateWelcomeMessage = async (userName: string): Promise<string> => {
  if (!ai) {
    console.warn("API Key is missing. Returning fallback message.");
    return `¡Bienvenido a Impulsa+, ${userName}! Estamos listos para ayudarte a crecer.`;
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Genera un mensaje de bienvenida corto, motivador y energético (máximo 20 palabras) para un usuario llamado ${userName} que acaba de entrar a la aplicación "Impulsa+", una app de productividad y crecimiento personal. En español.`;
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || `¡Hola ${userName}, bienvenido a tu nuevo comienzo!`;
  } catch (error) {
    console.error("Error generating welcome message:", error);
    return `¡Bienvenido de nuevo, ${userName}!`;
  }
};