"use client";
import React, { useState } from "react";
import { uploadFile, textToSpeech } from "../../../utils/api";

export default function Upload() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>("");

  // Handle file upload
  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!event.target.files) return;
    const file = event.target.files[0];
    setLoading(true);
    setError(null);

    try {
      const result = await uploadFile(file);
      setText(result.transcription ?? JSON.stringify(result));
    } catch (err: any) {
      console.error("Upload failed:", err);
      setError(err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle text-to-speech
  const handleSpeak = async () => {
    if (!text) return;
    setError(null);
    try {
      const url = await textToSpeech(text, "female", "en-US");
      setAudioUrl(url);
    } catch (err: any) {
      console.error("TTS failed:", err);
      setError(err.message || "TTS failed");
    }
  };

  return (
    <div className="p-4 space-y-4">
      <button className="px-4 py-2 bg-blue-500 text-white rounded">
        🎙️ Upload File
      </button>

      <input
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="block"
      />

      {loading ? (
        <p className="text-gray-100">⏳ Transcribing...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <div className="mt-4 space-y-2">
          <p className="text-gray-100">
            📝 <strong>Transcription:</strong> {text}
          </p>

          {text && (
            <button
              onClick={handleSpeak}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
            >
              🔊 Speak
            </button>
          )}

          {audioUrl && (
            <audio controls src={audioUrl} className="w-full mt-2"></audio>
          )}
        </div>
      )}
    </div>
  );
}
