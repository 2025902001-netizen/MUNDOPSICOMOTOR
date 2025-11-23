import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeEmotion = async (base64Image: string): Promise<string> => {
  try {
    // Remove header if present (data:image/png;base64,)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: cleanBase64,
            },
          },
          {
            text: `Actúa como un educador empático para niños y adolescentes. Analiza la expresión facial de la persona en la imagen. 
            Identifica la emoción principal (Felicidad, Calma, Sorpresa, Tristeza, Enojo, Miedo, o Neutral).
            
            Responde estrictamente con este formato JSON:
            {
              "emocion": "Nombre de la emoción",
              "mensaje": "Un mensaje corto y amigable (máximo 15 palabras) validando la emoción.",
              "recomendacion": "Una recomendación psicomotora o de respiración breve (máximo 15 palabras)."
            }
            `
          },
        ],
      },
      config: {
        responseMimeType: 'application/json',
      }
    });

    return response.text || '{}';
  } catch (error) {
    console.error("Error analyzing emotion:", error);
    throw new Error("No se pudo conectar con el asistente emocional.");
  }
};