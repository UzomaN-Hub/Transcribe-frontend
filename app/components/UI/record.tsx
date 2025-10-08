"use client";
import React, { useState, useEffect, useRef } from "react";
import { uploadRecordedAudio } from "../../../utils/api";
import RecordRTC from "recordrtc"; // Import RecordRTC

export default function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [loading, setLoading] = useState(false);

  // Corrected line: Use InstanceType<typeof RecordRTC> to get the instance type
  const recorderRef = useRef<InstanceType<typeof RecordRTC> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startRecording = async () => {
    if (typeof window === "undefined" || !navigator.mediaDevices) {
      console.error("Browser APIs not available.");
      return;
    }

    try {
      const userStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = userStream;

      const newRecorder = new RecordRTC(userStream, {
        type: "audio",
        mimeType: "audio/wav",
        recorderType: RecordRTC.StereoAudioRecorder,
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
      // Ensure current is not null before calling getBlob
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

  useEffect(() => {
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

  return (
    <div className="p-4 space-y-4">
      {!isRecording ? (
        <button
          onClick={startRecording}
          className="px-6 py-4 bg-red-500 text-white text-lg rounded"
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