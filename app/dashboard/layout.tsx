import { AudioLines, FileText, User } from "lucide-react";
import Link from "next/link";
import AddModal from "@/app/components/UI/Addmodal";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-cover bg-center animate-fade-bgd"></div>
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Navbar */}
      <nav className="z-10 w-full flex items-center justify-between bg-white shadow-md px-6 py-4">
        <Link href="/dashboard" className="text-2xl font-bold text-blue-600">
          Transcribe
        </Link>
        <AudioLines size={28} className="text-blue-600" />
      </nav>

      {/* Main content */}
      <main className="z-10 flex-1 p-4 overflow-y-auto sm:p-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="z-10 w-full bg-white shadow-inner px-6 py-3 flex items-center justify-around fixed bottom-0 left-0 sm:static">
        <button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
          <FileText size={24} />
          <span className="text-xs">Docs</span>
        </button>

        <AddModal />

        <button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
          <User size={24} />
          <span className="text-xs">Profile</span>
        </button>
      </footer>
    </div>
  );
}
