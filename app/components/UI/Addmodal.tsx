"use client";

import { useState } from "react";
import { Plus, Mic, Upload, Type, Languages } from "lucide-react";
import Link from "next/link";

export default function AddModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center focus:outline-none"
      >
        <div className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition ring-4 ring-blue-300">
          <Plus size={28} />
        </div>
        <span className="text-xs mt-1 text-blue-600">Add</span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-80">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Choose an option
            </h2>

            <div className="flex flex-col gap-3">
              {/* Live Record */}
              <Link href="/dashboard/record" onClick={() => setIsOpen(false)}>
                <button className="flex items-center gap-3 p-3 rounded-lg bg-blue-100 hover:bg-blue-200 transition w-full">
                  <Mic className="text-blue-600" />
                  <span className="text-gray-800 font-medium">Live Record</span>
                </button>
              </Link>

              {/* Upload Audio */}
              <Link href="/dashboard/upload" onClick={() => setIsOpen(false)}>
                <button className="flex items-center gap-3 p-3 rounded-lg bg-blue-100 hover:bg-blue-200 transition w-full">
                  <Upload className="text-blue-600" />
                  <span className="text-gray-800 font-medium">Upload Audio</span>
                </button>
              </Link>

              {/* Text → Speech */}
              <Link href="/dashboard/tts" onClick={() => setIsOpen(false)}>
                <button className="flex items-center gap-3 p-3 rounded-lg bg-blue-100 hover:bg-blue-200 transition w-full">
                  <Type className="text-blue-600" />
                  <span className="text-gray-800 font-medium">Text to Speech</span>
                </button>
              </Link>

              {/* Translate */}
              <Link href="/dashboard/translate" onClick={() => setIsOpen(false)}>
                <button className="flex items-center gap-3 p-3 rounded-lg bg-blue-100 hover:bg-blue-200 transition w-full">
                  <Languages className="text-blue-600" />
                  <span className="text-gray-800 font-medium">Translate</span>
                </button>
              </Link>
            </div>

            {/* Cancel */}
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 w-full py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
