"use client";
import { useState } from "react";
import { translateText } from "../../../utils/api";

export default function TranslatePage() {
  const [inputText, setInputText] = useState("");
  const [translated, setTranslated] = useState("");
  const [lang, setLang] = useState("fr"); // default lang is French
  const [loading, setLoading] = useState(false); 

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setTranslated("");

    try {
      const result = await translateText(inputText, lang);

      if (result?.translated_text) {
        setTranslated(result.translated_text);
      } else if (result?.detail) {
        //  Handles FastAPI HTTPException detail
        alert(`⚠️ Translation failed: ${result.detail}`);
      } else {
        alert("⚠️ Unexpected response from server.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Could not connect to backend. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold text-gray-200">Translator</h1>

      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter text to translate..."
        className="w-full h-28 p-3 border rounded-lg"
      />

      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="fr">French</option>
        <option value="es">Spanish</option>
        <option value="de">German</option>
        <option value="ig">Igbo</option>
        <option value="yo">Yoruba</option>
        <option value="ha">Hausa</option>
      </select>

      <button
        onClick={handleTranslate}
        disabled={loading}
        className={`px-4 py-2 rounded-lg ml-1 ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 text-white"
        }`}
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      {translated && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg text-gray-900">
          {translated}
        </div>
      )}
    </div>
  );
}
