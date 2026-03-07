
import { GoogleGenAI } from "@google/genai";

export const generateTransformationImage = async (prompt: string): Promise<string | null> => {
  try {
    // Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // We use gemini-2.5-flash-image for general high-quality image generation as per task type
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Professional, cinematic, high-resolution conceptual image representing: ${prompt}. Style: Minimalist, futuristic, dark background, professional data overlays, subtle UI fragments, clean composition, business aesthetic. Arabic investor vibe.`,
          },
        ],
      },
    });

    // Iterate through candidates and parts to find the image part as per guidelines
    if (response.candidates && response.candidates[0] && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    return null;
  }
};
