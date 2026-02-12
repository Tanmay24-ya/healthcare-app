import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

export async function generateText(prompt: string) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-1.5-flash",
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("FULL GEMINI ERROR:", error);
        throw error;
    }
}
