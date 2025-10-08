"use client";
import React, { useState } from "react";
import { uploadRecordedAudio } from "../../../utils/api";
import RecordRTC from "recordrtc";

export default function Record() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [loading, setLoading] = useState(false);
  const [recorder, setRecorder] = useState<any>(null);
  const [stream, setStream] = useState<MediaStream | null>(null); 

  // ✅ Start recording
  const startRecording = async () => {
    const userStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    setStream(userStream); 

    const newRecorder = new RecordRTC(userStream, {
      type: "audio",
      mimeType: "audio/wav",
      recorderType: RecordRTC.StereoAudioRecorder,
      desiredSampRate: 16000, // 16kHz sample rate
      numberOfAudioChannels: 1,
    });

    newRecorder.startRecording();
    setRecorder(newRecorder);
    setIsRecording(true);
  };

  // this will stop recording and upload
  const stopRecording = async () => {
    if (!recorder) return;

    setLoading(true);
    recorder.stopRecording(async () => {
      const blob = recorder.getBlob();

      // this will turn off mic completely
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }

      try {
        const result = await uploadRecordedAudio(blob);
        setTranscription(result.transcription || "No text detected");
      } catch (err) {
        console.error("Upload failed:", err);
      } finally {
        setLoading(false);
        setIsRecording(false);
      }
    });
  };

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
