"use client";
import React, { useState, useEffect, useRef } from "react";
import { uploadRecordedAudio } from "../../../utils/api";

interface IRecordRTC {
  new (stream: MediaStream, options?: any): IRecordRTCInstance;
  StereoAudioRecorder: any;
}

interface IRecordRTCInstance {
  startRecording(): void;
  stopRecording(callback: () => void): void;
  getBlob(): Blob;
  destroy(): void;
}

type RecordRTCModule = {
  default: IRecordRTC;
};

export default function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordRTCLoaded, setRecordRTCLoaded] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [loading, setLoading] = useState(false);

  const RecordRTCRef = useRef<IRecordRTC | null>(null);
  const recorderRef = useRef<IRecordRTCInstance | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("recordrtc")
        .then((mod: RecordRTCModule) => {
          RecordRTCRef.current = mod.default;
          setRecordRTCLoaded(true); // ✅ Mark as loaded
        })
        .catch((err) => {
          console.error("Failed to load RecordRTC:", err);
        });
    }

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
  }, []);

  // ✅ Start recording
  const startRecording = async () => {
    if (!RecordRTCRef.current || typeof window === "undefined" || !navigator.mediaDevices) {
      console.error("RecordRTC not loaded or browser APIs not available.");
      return;
    }

    try {
      const userStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = userStream;

      const RTC = RecordRTCRef.current;
      const newRecorder = new RTC(userStream, {
        type: "audio",
        mimeType: "audio/wav",
        recorderType: RTC.StereoAudioRecorder,
        desiredSampRate: 16000,
        numberOfAudioChannels: 1,
      });

      newRecorder.startRecording();
      recorderRef.current = newRecorder;
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopRecording = async () => {
    if (!recorderRef.current) return;

    setLoading(true);
    recorderRef.current.stopRecording(async () => {
      const blob = recorderRef.current!.getBlob();

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }

      try {
        const result = await uploadRecordedAudio(blob);
        setTranscription(result.transcription || "No text detected");
      } catch (err) {
        console.error("Upload failed:", err);
      } finally {
        setLoading(false);
        setIsRecording(false);
        recorderRef.current = null;
      }
    });
  };

  return (
    <div className="p-4 space-y-4">
      {!isRecording ? (
        <button
          onClick={startRecording}
          disabled={!recordRTCLoaded} // ✅ use this state instead
          className="px-6 py-4 bg-red-500 text-white text-lg rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {recordRTCLoaded ? "🎙️ Start Recording" : "Loading Recorder..."}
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
        transcription && (
          <p className="mt-4 text-gray-100 text-lg">
            📝 <strong>Transcription:</strong> {transcription}
          </p>
        )
      )}
    </div>
  );
}
