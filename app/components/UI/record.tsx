"use client";
import React, { useState, useEffect, useRef } from "react";
import { uploadRecordedAudio } from "../../../utils/api";

// NO direct import of RecordRTC here. It will be loaded dynamically.
// We declare a type for RecordRTC here to satisfy TypeScript without importing the actual library on the server.
// This is a common pattern for "shims" or client-side only modules.
interface IRecordRTC {
  new (stream: MediaStream, options?: any): IRecordRTCInstance;
  StereoAudioRecorder: any; // Add StereoAudioRecorder if it's a static property
  // Add any other static properties or methods you use
}

interface IRecordRTCInstance {
  startRecording(): void;
  stopRecording(callback: () => void): void;
  getBlob(): Blob;
  destroy(): void;
  // Add other methods/properties you might use from the instance
}

// Ensure the type is correctly applied to the ref
type RecordRTCModule = {
    default: IRecordRTC;
}

export default function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [loading, setLoading] = useState(false);

  // Store the RecordRTC constructor itself, once dynamically loaded
  const RecordRTCRef = useRef<IRecordRTC | null>(null);
  const recorderRef = useRef<IRecordRTCInstance | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Load RecordRTC dynamically on the client side after component mounts
  useEffect(() => {
    // Only attempt to load if in a browser environment
    if (typeof window !== "undefined") {
      import("recordrtc")
        .then((mod: RecordRTCModule) => {
          RecordRTCRef.current = mod.default;
        })
        .catch((err) => {
          console.error("Failed to load RecordRTC:", err);
        });
    }

    // Cleanup function: important for releasing resources
    return () => {
      if (recorderRef.current) {
        recorderRef.current.destroy();
        recorderRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []); // Empty dependency array means this runs once on mount and once on unmount

  // ✅ Start recording
  const startRecording = async () => {
    // Check if RecordRTC is loaded and browser APIs are available
    if (!RecordRTCRef.current || typeof window === "undefined" || !navigator.mediaDevices) {
      console.error("RecordRTC not loaded or browser APIs not available.");
      return;
    }

    try {
      const userStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = userStream;

      const RTC = RecordRTCRef.current; // Get the loaded RecordRTC constructor
      const newRecorder = new RTC(userStream, {
        type: "audio",
        mimeType: "audio/wav",
        recorderType: RTC.StereoAudioRecorder, // Use RTC for static properties
        desiredSampRate: 16000,
        numberOfAudioChannels: 1,
      });

      newRecorder.startRecording();
      recorderRef.current = newRecorder;
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      // Handle permission denial or other errors gracefully
    }
  };

  // this will stop recording and upload
  const stopRecording = async () => {
    if (!recorderRef.current) return;

    setLoading(true);
    recorderRef.current.stopRecording(async () => {
      const blob = recorderRef.current!.getBlob(); // Use ! since we checked for null

      // this will turn off mic completely
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null; // Clear stream ref
      }

      try {
        const result = await uploadRecordedAudio(blob);
        setTranscription(result.transcription || "No text detected");
      } catch (err) {
        console.error("Upload failed:", err);
      } finally {
        setLoading(false);
        setIsRecording(false);
        recorderRef.current = null; // Clear recorder ref
      }
    });
  };

  return (
    <div className="p-4 space-y-4">
      {!isRecording ? (
        <button
          onClick={startRecording}
          // Disable button if RecordRTC isn't loaded yet, or not in browser
          disabled={!RecordRTCRef.current || typeof window === "undefined"}
          className="px-6 py-4 bg-red-500 text-white text-lg rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          🎙️ Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="px-6 py-4 bg-gray-600 text-white text-lg rounded"
        >
          ⏹️ Stop Recording
        </button>
      )}

      {loading ? (
        <p className="text-gray-100">⏳ Transcribing...</p>
      ) : (
        <p className="mt-4 text-gray-100 text-lg">
          📝 <strong>Transcription:</strong> {transcription}
        </p>
      )}
    </div>
  );
}