"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { languages } from "@/lib/utils";
import { User, Stethoscope, ArrowRight } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [role, setRole] = useState<"doctor" | "patient">("patient");
  const [lang, setLang] = useState("en");

  const handleStart = () => {
    // Pass config via URL params for simplicity
    const target = role === "doctor" ? "hi" : "en"; // Default target mapping
    router.push(`/chat?role=${role}&lang=${lang}&target=${target}`);
  };

  return (
    <main className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Welcome</h1>
        <p className="text-center text-gray-500 mb-8">Select your role to begin translation</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => setRole("patient")}
            className={`p-6 rounded-2xl flex flex-col items-center gap-3 border-2 transition-all ${role === "patient"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-100 hover:border-blue-200"
              }`}
          >
            <User className="h-8 w-8" />
            <span className="font-semibold">Patient</span>
          </button>
          <button
            onClick={() => setRole("doctor")}
            className={`p-6 rounded-2xl flex flex-col items-center gap-3 border-2 transition-all ${role === "doctor"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-100 hover:border-blue-200"
              }`}
          >
            <Stethoscope className="h-8 w-8" />
            <span className="font-semibold">Doctor</span>
          </button>
        </div>

        <div className="space-y-2 mb-8">
          <label className="text-sm font-medium text-gray-700">I speak:</label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleStart}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          Enter Session <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </main>
  );
}