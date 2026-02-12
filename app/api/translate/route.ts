import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/gemini";

export async function POST(req: NextRequest) {
    try {
        const { text, targetLanguage } = await req.json();
        const prompt = `Translate this text to ${targetLanguage}. Return ONLY the translation. Text: "${text}"`;
        const translatedText = await generateText(prompt);
        return NextResponse.json({ translatedText });
    } catch (error) {
        return NextResponse.json({ error: "Translation failed" }, { status: 500 });
    }
}