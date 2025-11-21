import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';

// Ensure API Key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

const SYSTEM_INSTRUCTION = `
Вы — ИИ-ассистент профессионального массажиста. 
Массажист получил образование в Израиле (Институт Вингейта), что подразумевает высокие стандарты, глубокое знание анатомии и использование передовых техник (медицинский массаж, спортивный, глубокотканный).
Ваша задача — общаться с клиентами на русском языке.
Будьте вежливы, профессиональны и заботливы.
Не ставьте медицинских диагнозов, всегда рекомендуйте очную консультацию.
Акцентируйте внимание на комплексном подходе к здоровью, свойственном израильской школе.
`;

export const sendMessageToGemini = async (history: Message[], newMessage: string): Promise<string> => {
  try {
    const model = 'gemini-3-pro-preview';
    
    // Convert history to Gemini format
    // Note: For simple generateContent, we usually just concatenate or use chat session. 
    // Here we will use a fresh generateContent for simplicity with context or chat if we persist session object.
    // To keep it stateless for this demo service, we'll simulate chat by sending history context if needed, 
    // but using ai.chats.create is better for multi-turn.
    
    // Let's use a chat session for better context handling
    const chat = ai.chats.create({
        model: model,
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
        }
    });

    // Replay history (excluding the very last new message which we will send)
    // In a real app, you might persist the 'chat' object, but here we re-hydrate basic context if needed
    // Or simpler: just send the prompt with previous context if the API allows. 
    // For this implementation, we will assume a single turn or simple session for the demo component 
    // to avoid complex state management across re-renders without a backend.
    // However, to support the "Chat" feature properly:
    
    const historyParts = history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
    }));

    // Since we can't easily inject history into a new chat object in the specific @google/genai SDK 
    // without a specific 'history' param in create (which exists in some versions), 
    // we will try to strictly follow the user prompt requirements for gemini-3-pro-preview.
    
    // We will pass the full conversation as text prompt for simplicity and robustness in this stateless function,
    // or use the history feature if available. 
    // Let's use the standard chat.sendMessage approach, assuming the component holds the session or we treat it as single turn.
    // A robust "Chat" usually needs the Chat object to persist. 
    // For this generic service file, I'll assume the component manages the 'chat' instance or we just send text.
    
    // ACTUAL IMPLEMENTATION: Single turn with history context string construction to ensure it works statelessly
    // OR we instantiate a chat just for this request (which loses context).
    // Better: Let's make this function take a history and format it into a prompt for a single generation, 
    // OR return a Chat object helper. 
    
    // Let's do the most robust stateless way: Prompt Engineering with History.
    
    const prompt = `
    История переписки:
    ${history.map(h => `${h.role === 'user' ? 'Клиент' : 'Ассистент'}: ${h.text}`).join('\n')}
    
    Клиент: ${newMessage}
    Ассистент:
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Извините, я не смог сгенерировать ответ.";

  } catch (error) {
    console.error("Error in sendMessageToGemini:", error);
    return "Произошла ошибка при связи с сервером ИИ. Пожалуйста, попробуйте позже.";
  }
};

export const analyzeImageWithGemini = async (base64Image: string, promptText: string): Promise<string> => {
  try {
    // Remove data URL header if present
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming jpeg for simplicity, or detect from header
              data: cleanBase64
            }
          },
          {
            text: promptText || "Проанализируй это изображение в контексте массажной терапии. Если это человек, отметь возможные зоны напряжения. Отвечай на русском."
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Не удалось проанализировать изображение.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    return "Произошла ошибка при анализе изображения.";
  }
};