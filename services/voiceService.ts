import { GoogleGenAI, Modality } from "@google/genai";
import { AssistantVoice } from "../types";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

let hasInteracted = false;
let currentAudio: HTMLAudioElement | null = null;

export const enableAudio = () => {
  hasInteracted = true;
};

export const stopSpeech = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  window.speechSynthesis.cancel();
};

export const speak = async (text: string, voice: AssistantVoice): Promise<void> => {
  if (!text || !hasInteracted) return;

  stopSpeech();

  try {
    const voiceName = voice === AssistantVoice.FEMALE ? "Kore" : "Zephyr";
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioBlob = base64ToBlob(base64Audio, "audio/wav");
      const audioUrl = URL.createObjectURL(audioBlob);
      currentAudio = new Audio(audioUrl);
      return new Promise((resolve) => {
        if (!currentAudio) {
          resolve();
          return;
        }
        
        currentAudio.onended = () => {
          URL.revokeObjectURL(audioUrl);
          resolve();
        };
        currentAudio.onerror = (e) => {
          console.error("Audio play error (WAV):", e);
          URL.revokeObjectURL(audioUrl);
          // Try fallback to browser TTS if WAV fails
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'es-ES';
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          window.speechSynthesis.speak(utterance);
        };

        currentAudio.play().catch((playError: any) => {
          console.warn("Audio play error (WAV) - trying fallback:", playError);
          URL.revokeObjectURL(audioUrl);
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'es-ES';
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          window.speechSynthesis.speak(utterance);
        });
      });
    }
  } catch (error) {
    console.error("Error generating speech:", error);
    // Fallback to browser TTS if Gemini fails
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    });
  }
};

const base64ToBlob = (base64: string, mimeType: string): Blob => {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
};
