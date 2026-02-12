import ReactMarkdown from "react-markdown";
import { FileText, X } from "lucide-react";

interface Props {
    summary: string;
    onClose: () => void;
}

export default function SummaryPanel({ summary, onClose }: Props) {
    if (!summary) return null;

    return (
        <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-2xl p-6 overflow-y-auto border-l border-gray-200 z-50 transform transition-transform">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-blue-600">
                    <FileText className="h-6 w-6" />
                    <h2 className="text-xl font-bold">Medical Summary</h2>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                    <X className="h-5 w-5 text-gray-500" />
                </button>
            </div>

            <div className="prose prose-sm prose-blue">
                <ReactMarkdown>{summary}</ReactMarkdown>
            </div>
        </div>
    );
}