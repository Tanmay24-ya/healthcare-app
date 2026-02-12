"use client";

import { useSearchParams } from "next/navigation";
import ChatWindow from "./components/ChatWindow";
import { Role } from "@/lib/types";
import { Suspense } from "react";

function ChatContent() {
    const params = useSearchParams();
    const role = (params.get("role") as Role) || "patient";
    const lang = params.get("lang") || "en";

    // Logic: If I am doctor (English), target is Patient (Hindi/Spanish)
    // For this demo, we hardcode defaults or read from params.
    const target = role === 'doctor' ? 'hi' : 'en';

    return <ChatWindow userRole={role} userLang={lang} targetLang={target} />;
}

export default function ChatPage() {
    return (
        <Suspense fallback={<div>Loading session...</div>}>
            <ChatContent />
        </Suspense>
    );
}