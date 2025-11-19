import { GoogleGenAI, Chat, Modality } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Image Generation Service
export const generateImage = async (prompt: string, aspectRatio: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No se generó ninguna imagen.");
    }
  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Error al generar la imagen. Revisa la consola para más detalles.");
  }
};

// Image Editing Service
export const editImage = async (prompt: string, image: { data: string; mimeType: string }): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: image.data,
              mimeType: image.mimeType,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No se generó ninguna imagen editada.");
  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("Error al editar la imagen. Revisa la consola para más detalles.");
  }
};


// Chatbot Service
let chatInstance: Chat | null = null;

const getChatInstance = (): Chat => {
    if (!chatInstance) {
        chatInstance = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: 'Eres un asistente de IA útil y creativo. Proporciona respuestas claras, concisas y amigables.',
            },
        });
    }
    return chatInstance;
}

export const getChatResponse = async (message: string): Promise<string> => {
  try {
    const chat = getChatInstance();
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error getting chat response:", error);
    throw new Error("Error al obtener la respuesta del chat. Revisa la consola para más detalles.");
  }
};