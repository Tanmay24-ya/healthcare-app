import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/gemini";

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();
        const conversation = messages.map((m: any) => `${m.role}: ${m.translatedText}`).join("\n");
        const prompt = `Create a medical SOAP note summary (Chief Complaint, History, Plan) for: \n${conversation}`;
        const summary = await generateText(prompt);
        return NextResponse.json({ summary });
    } catch (error) {
        return NextResponse.json({ error: "Summarization failed" }, { status: 500 });
    }
}