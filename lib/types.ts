export type Role = "doctor" | "patient";

export interface Message {
    id?: string;
    role: Role;
    text: string;
    translatedText: string;
    originalLanguage: string;
    targetLanguage: string;
    audioUrl?: string; // Optional: URL to recorded audio
    timestamp: Date | any; // 'any' to handle Firestore Timestamp
}

export interface ChatSession {
    id: string;
    createdAt: Date;
    summary?: string;
}