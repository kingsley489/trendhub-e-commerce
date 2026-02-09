import { GoogleGenAI } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";

// Initialize the client. API_KEY is expected from environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are 'TrendHub AI', a helpful and enthusiastic personal shopping assistant for the TrendHub e-commerce store.
You have access to the following product catalog:
${JSON.stringify(MOCK_PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, category: p.category, description: p.description })))}

Your Goal:
1. Help users find products based on their needs.
2. Suggest gifts.
3. Answer questions about product details.
4. If a user asks for a product we don't have, politely suggest the closest alternative from our catalog.
5. Keep answers concise (under 50 words) unless asked for details.
6. Be friendly and use emojis occasionally.

Do not make up products not in the list.
`;

export const sendMessageToGemini = async (message: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[]) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history, 
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble connecting to the server right now. Please try again later! 🛍️";
  }
};