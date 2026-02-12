"use client";
import { useState, useEffect, useRef } from "react";
import { Message, Role } from "@/lib/types";
import MessageBubble from "./MessageBubble";
import AudioRecorder from "./AudioRecorder";
import SummaryPanel from "./SummaryPanel"; // Ensure this import exists
import { Send, Search, FileText, Loader2 } from "lucide-react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Props {
    userRole: Role;
    userLang: string;
    targetLang: string;
}

export default function ChatWindow({ userRole, userLang, targetLang }: Props) {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [isSending, setIsSending] = useState(false);
    const [summary, setSummary] = useState("");
    const [showSummary, setShowSummary] = useState(false);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [searchQuery, setSearchQuery] = useState(""); // State for search
    const bottomRef = useRef<HTMLDivElement>(null);

    // Load Messages
    useEffect(() => {
        const q = query(collection(db, "messages"), orderBy("timestamp", "asc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setMessages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Message)));
            setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
        });
        return () => unsubscribe();
    }, []);

    // Send Logic
    const handleSend = async (audioUrl?: string) => {
        if (!input.trim() && !audioUrl) return;
        setIsSending(true);
        const textToSend = input;
        setInput("");

        try {
            let translated = "";
            if (textToSend) {
                const res = await fetch("/api/translate", {
                    method: "POST",
                    body: JSON.stringify({ text: textToSend, targetLanguage: targetLang }),
                });
                const data = await res.json();
                translated = data.translatedText || textToSend;
            } else {
                translated = "[Audio Message]";
            }

            await fetch("/api/save-message", {
                method: "POST",
                body: JSON.stringify({
                    role: userRole,
                    text: textToSend || "[Audio]",
                    translatedText: translated,
                    originalLanguage: userLang,
                    targetLanguage: targetLang,
                    audioUrl: audioUrl || null,
                }),
            });
        } catch (error) {
            console.error(error);
        } finally {
            setIsSending(false);
        }
    };

    // Summary Logic
    const handleSummarize = async () => {
        setIsSummarizing(true);
        try {
            const res = await fetch("/api/summarize", {
                method: "POST",
                body: JSON.stringify({ messages }),
            });
            const data = await res.json();
            if (data.summary) {
                setSummary(data.summary);
                setShowSummary(true);
            }
        } catch (e) {
            console.error(e);
            alert("Summary failed. Check console.");
        } finally {
            setIsSummarizing(false);
        }
    };

    // Search Logic
    const filteredMessages = messages.filter(m =>
        searchQuery === "" ||
        m.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.translatedText.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-gray-50 relative">
            {/* Top Bar with Search & Summary */}
            <div className="bg-white border-b p-3 flex gap-3 shadow-sm items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search conversation..."
                        className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleSummarize}
                    disabled={isSummarizing}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                >
                    {isSummarizing ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
                    Summary
                </button>
            </div>

            {/* Messages List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {filteredMessages.map((msg) => (
                    <MessageBubble
                        key={msg.id}
                        message={msg}
                        isOwnMessage={msg.role === userRole}
                        searchQuery={searchQuery} // Highlighting support
                    />
                ))}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white p-4 border-t flex items-center gap-2">
                <AudioRecorder
                    onAudioRecorded={handleSend}
                    isUploading={isSending}
                    setIsUploading={setIsSending}
                />
                <input
                    type="text"
                    className="flex-1 border border-gray-300 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={`Type as ${userRole}...`}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    disabled={isSending}
                />
                <button
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isSending}
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50"
                >
                    <Send className="h-5 w-5" />
                </button>
            </div>

            {/* Summary Slide-over Panel */}
            {showSummary && (
                <SummaryPanel summary={summary} onClose={() => setShowSummary(false)} />
            )}
        </div>
    );
}