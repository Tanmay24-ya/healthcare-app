import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="w-full bg-blue-600 text-white p-4 shadow-md">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <Stethoscope className="h-6 w-6" />
                    <span>NaoTranslate</span>
                </Link>
                <div className="text-sm opacity-90">Doctor-Patient Bridge</div>
            </div>
        </nav>
    );
}