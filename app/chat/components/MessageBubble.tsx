import { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface Props {
    message: Message;
    isOwnMessage: boolean;
    searchQuery?: string; // New prop for search
}

// Helper to highlight text
const HighlightedText = ({ text, query }: { text: string; query?: string }) => {
    if (!query) return <>{text}</>;
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return (
        <>
            {parts.map((part, i) =>
                part.toLowerCase() === query.toLowerCase() ? (
                    <span key={i} className="bg-yellow-200 text-black font-bold px-1 rounded">{part}</span>
                ) : (
                    part
                )
            )}
        </>
    );
};

export default function MessageBubble({ message, isOwnMessage, searchQuery }: Props) {
    return (
        <div className={cn("flex w-full mb-4", isOwnMessage ? "justify-end" : "justify-start")}>
            <div
                className={cn(
                    "max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl shadow-sm relative",
                    isOwnMessage
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
                )}
            >
                {/* Role & Time */}
                <div className="flex justify-between items-center mb-1 opacity-70">
                    <span className="text-xs font-bold uppercase tracking-wide">{message.role}</span>
                    <span className="text-[10px]">{new Date(message.timestamp?.seconds * 1000 || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                {/* Original Text */}
                <div className="text-sm opacity-90 mb-2 leading-relaxed border-b border-white/20 pb-2">
                    <HighlightedText text={message.text} query={searchQuery} />
                </div>

                {/* Translated Text (Main Focus) */}
                <div className="text-lg font-medium leading-snug">
                    <HighlightedText text={message.translatedText} query={searchQuery} />
                </div>

                {/* Audio Player */}
                {message.audioUrl && (
                    <div className="mt-3 bg-black/10 p-2 rounded-lg flex items-center gap-2">
                        <audio controls src={message.audioUrl} className="h-8 w-full" />
                    </div>
                )}
            </div>
        </div>
    );
}