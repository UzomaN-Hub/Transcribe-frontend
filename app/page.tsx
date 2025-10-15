import { Mic } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background container with animation */}
      <div className="absolute inset-0 bg-cover bg-center animate-fade-bg"></div>

      {/* Overlay to darken the background */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main content */}
      <div className="relative z-10 cursor-pointer bg-gray-200/20 w-96 2xl:w-[32rem] h-screen md:h-[90vh] items-center flex flex-col gap-2 transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:drop-shadow-[0_0_45px_rgba(128,128,128,0.3)]">
        <div className="flex items-center justify-center mt-40 2xl:mt-52">
          <Mic size={100} color="white" />
        </div>

        <span className="p-3 mb-20">
          <h2 className="text-white text-2xl">Transcribe</h2>
        </span>

        <Link href="/welcome">
          <button className="border border-yellow-700 hover:border-green-500 rounded-md px-6 py-3 bg-white cursor-pointer text-md text-yellow-700 hover:text-green-500 2xl:mt-52">
            Get Started
          </button>
        </Link>
      </div>
    </main>
  );
}
