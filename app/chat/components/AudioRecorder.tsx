import { useState, useRef } from "react";
import { Mic, Square, Loader2, AlertCircle } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";

interface Props {
    onAudioRecorded: (url: string) => void;
    isUploading: boolean;
    setIsUploading: (val: boolean) => void;
}

export default function AudioRecorder({ onAudioRecorded, isUploading, setIsUploading }: Props) {
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            // Check browser support
            let mimeType = "audio/webm";
            if (MediaRecorder.isTypeSupported("audio/mp4")) {
                mimeType = "audio/mp4";
            }

            const mediaRecorder = new MediaRecorder(stream, { mimeType });
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            mediaRecorder.onstop = async () => {
                setIsUploading(true);
                const blob = new Blob(chunksRef.current, { type: mimeType });

                // Upload to Firebase
                const ext = mimeType.split("/")[1];
                const filename = `audio/${Date.now()}.${ext}`;
                const storageRef = ref(storage, filename);

                try {
                    await uploadBytes(storageRef, blob);
                    const url = await getDownloadURL(storageRef);
                    onAudioRecorded(url);
                } catch (err) {
                    console.error("Firebase Upload Error:", err);
                    alert("Upload failed. Check Firebase Storage Rules.");
                } finally {
                    setIsUploading(false);
                }
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Mic Error:", err);
            alert("Microphone access denied. Please allow permissions in your browser.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            // Stop the stream tracks to turn off the red dot
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    return (
        <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isUploading}
            className={`p-3 rounded-full transition-all duration-300 shadow-md ${isRecording
                    ? "bg-red-500 hover:bg-red-600 animate-pulse ring-4 ring-red-200"
                    : "bg-white border border-gray-200 hover:bg-gray-100"
                }`}
            title={isRecording ? "Stop Recording" : "Start Recording"}
        >
            {isUploading ? (
                <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
            ) : isRecording ? (
                <Square className="h-5 w-5 text-white fill-current" />
            ) : (
                <Mic className="h-5 w-5 text-blue-600" />
            )}
        </button>
    );
}