// Defining my backend API base URL as a constant so I can reuse it easily
const API_BASE_URL = "https://transcribe-backend-25.onrender.com";

// 1. Upload normal file (from input)
export async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/transcribe/`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload file");
  }

  return response.json();
}

// 2. Upload recorded audio from browser mic
export async function uploadRecordedAudio(blob: Blob) {
  const formData = new FormData();
  const file = new File([blob], "recorded_audio.wav", { type: "audio/wav" });
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/transcribe/`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload recorded audio");
  }

  return response.json();
}

// 3. Convert text → speech (TTS)
export async function textToSpeech(
  text: string,
  voice: "male" | "female" = "male",
  lang: string
) {
  const formData = new FormData();
  formData.append("text", text);
  formData.append("voice", voice);
  formData.append("lang", lang); 

  const targetLang = lang.split("-")[0]; // Extract language code (e.g., "fr" from "fr-FR")
  formData.append("target_lang", targetLang); 

  const response = await fetch(`${API_BASE_URL}/tts/`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to convert text to speech");
  }

  // Returns audio as blob so frontend can play it
  const audioBlob = await response.blob();
  return URL.createObjectURL(audioBlob);
}

// 4. Translate text
export async function translateText(text: string, targetLang: string) {
  const formData = new FormData();
  formData.append("text", text);
  formData.append("target_lang", targetLang);

  const response = await fetch(`${API_BASE_URL}/translate/`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to translate text");
  }

  return response.json(); 
}