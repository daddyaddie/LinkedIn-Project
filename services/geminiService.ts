
import { GoogleGenAI, Type } from "@google/genai";
import { Message } from '../types';

// Support both build-time (Vite define) and runtime (window.process) env injection
const runtimeProcess = (typeof window !== 'undefined' && (window as any).process)
  ? (window as any).process
  : (typeof globalThis !== 'undefined' ? (globalThis as any).process : undefined);

// Prefer runtime env (window.process.env), then Vite-provided import.meta.env fallbacks
const API_KEY: string | undefined = (runtimeProcess?.env?.API_KEY as string | undefined)
  || ((import.meta as any)?.env?.GEMINI_API_KEY as string | undefined)
  || ((import.meta as any)?.env?.API_KEY as string | undefined);

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

export const getSummary = async (messages: Message[]): Promise<string> => {
  try {
    const chatHistory = messages.map(msg => `${msg.senderId}: ${msg.text}`).join('\n');
    const prompt = `Summarize the following conversation concisely:\n\n${chatHistory}`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingBudget: 0 }
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error summarizing thread:", error);
    return "Sorry, I couldn't generate a summary at this time.";
  }
};

export const getSmartReplies = async (lastMessage: Message): Promise<string[]> => {
  try {
    const prompt = `Based on the last message in a conversation, generate 3 short, distinct, and relevant reply suggestions. The last message is: "${lastMessage.text}"`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    replies: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    }
                }
            }
        }
    });

    const jsonText = response.text;
    const parsed = JSON.parse(jsonText);
    return parsed.replies || [];

  } catch (error) {
    console.error("Error getting smart replies:", error);
    return ["Got it.", "Thanks!", "Let me check."]; // Fallback replies
  }
};

export const getIcebreaker = async (participantName: string): Promise<string> => {
    try {
        const prompt = `Generate a friendly and professional icebreaker message to start a new chat with a colleague named ${participantName}. Keep it under 20 words.`;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              thinkingConfig: { thinkingBudget: 0 }
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error generating icebreaker:", error);
        return `Hey ${participantName}, hope you're having a great week!`; // Fallback icebreaker
    }
};
