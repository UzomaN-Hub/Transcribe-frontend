"use client";

import React, { useState } from "react";
import { textToSpeech } from "../../../utils/api";

export default function TTSPage() {
  const [inputText, setInputText] = useState("");
  const [voice, setVoice] = useState<"male" | "female">("male");
  const [lang, setLang] = useState("en-US");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    if (!inputText.trim()) return alert("Please enter some text");
    setLoading(true);
    try {
    // Step 2: Send translated text to TTS
      const url = await textToSpeech(inputText, voice, lang);
      setAudioUrl(url);
    } catch (err) {
      console.error("TTS failed", err);
      alert("Failed to convert text to speech");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold text-gray-200">Text to Speech</h1>

      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter text here..."
        className="w-full h-28 p-3 border rounded-lg"
      />

      <div className="flex items-center gap-4">
        {/* Voice Selector */}
        <select
          value={voice}
          onChange={(e) => setVoice(e.target.value as "male" | "female")}
          className="p-2 border rounded"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        {/* Language Selector */}
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="en-US">English (US)</option>
          <option value="en-GB">English (UK)</option>
          <option value="fr-FR">French</option>
          <option value="es-ES">Spanish</option>
          <option value="de-DE">German</option>
        </select>
      </div>

      <button
        onClick={handleConvert}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        {loading ? "Converting..." : "Convert to Speech"}
      </button>

      {audioUrl && (
        <div className="mt-4">
          <audio controls src={audioUrl} className="w-full" />
        </div>
      )}
    </div>
  );
}
