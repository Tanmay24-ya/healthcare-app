import { NextRequest, NextResponse } from "next/server";
// In a real production app, use Algolia/Elasticsearch.
// For this hackathon, we will accept the messages array and filter it here 
// or query firestore if we had the admin SDK set up.
// Let's do a simple text filter logic to show backend logic.

export async function POST(req: NextRequest) {
    const { query, messages } = await req.json();

    if (!query) return NextResponse.json({ results: [] });

    const lowerQuery = query.toLowerCase();

    const results = messages.filter((msg: any) =>
        msg.text.toLowerCase().includes(lowerQuery) ||
        msg.translatedText.toLowerCase().includes(lowerQuery)
    );

    return NextResponse.json({ results });
}