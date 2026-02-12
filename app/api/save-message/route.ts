import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase"; // Using client SDK for simplicity in this demo
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();

        // Validate data
        if (!data.text || !data.role) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        const docRef = await addDoc(collection(db, "messages"), {
            ...data,
            timestamp: serverTimestamp(),
        });

        return NextResponse.json({ id: docRef.id, success: true });
    } catch (error) {
        return NextResponse.json({ error: "Database save failed" }, { status: 500 });
    }
}