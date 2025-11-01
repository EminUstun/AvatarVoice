import createContextHook from "@nkzw/create-context-hook";
import { Audio } from "expo-av";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";

export type Message = {
  id: string;
  text: string;
  timestamp: number;
  audioUri?: string;
};

export type AvatarState = "idle" | "speaking" | "generating";

export const [AvatarProvider, useAvatar] = createContextHook(() => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMessageIndex, setCurrentMessageIndex] = useState<number>(-1);
  const [avatarState, setAvatarState] = useState<AvatarState>("idle");
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isMouthOpen, setIsMouthOpen] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const speakWithWebAPI = useCallback(
    async (text: string, onStart: () => void, onEnd: () => void): Promise<boolean> => {
      if (Platform.OS === "web" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = "en-US";
          utterance.rate = 0.95;
          utterance.pitch = 1.1;
          utterance.volume = 1.0;
          
          const voices = window.speechSynthesis.getVoices();
          const femaleVoice = voices.find(
            (voice) =>
              voice.name.includes("Female") ||
              voice.name.includes("Samantha") ||
              voice.name.includes("Victoria") ||
              voice.name.includes("Zira")
          );
          if (femaleVoice) {
            utterance.voice = femaleVoice;
          }

          utterance.onstart = onStart;
          utterance.onend = onEnd;
          utterance.onerror = onEnd;

          window.speechSynthesis.speak(utterance);
          return true;
        } catch (error) {
          console.error("[Avatar] Web Speech API error:", error);
          return false;
        }
      }
      return false;
    },
    []
  );

  const playMessage = useCallback(
    async (message: Message) => {
      try {
        console.log("[Avatar] Playing message:", message.id);
        
        if (sound) {
          console.log("[Avatar] Unloading previous sound");
          await sound.unloadAsync();
          setSound(null);
        }

        if (Platform.OS === "web" && "speechSynthesis" in window) {
          setAvatarState("speaking");
          
          let mouthInterval: ReturnType<typeof setInterval> | null = null;

          const onStart = () => {
            console.log("[Avatar] Web speech started");
            mouthInterval = setInterval(() => {
              setIsMouthOpen((prev) => !prev);
            }, 150);
          };

          const onEnd = () => {
            console.log("[Avatar] Web speech ended");
            if (mouthInterval) {
              clearInterval(mouthInterval);
            }
            setIsMouthOpen(false);
            setAvatarState("idle");
          };

          await speakWithWebAPI(message.text, onStart, onEnd);
        } else {
          console.log("[Avatar] Web Speech API not available, using silent mode");
          setAvatarState("speaking");
          
          const mouthInterval = setInterval(() => {
            setIsMouthOpen((prev) => !prev);
          }, 150);

          const duration = Math.max(2000, message.text.length * 50);
          setTimeout(() => {
            clearInterval(mouthInterval);
            setIsMouthOpen(false);
            setAvatarState("idle");
          }, duration);
        }
      } catch (error) {
        console.error("[Avatar] Error playing message:", error);
        setAvatarState("idle");
        setIsMouthOpen(false);
      }
    },
    [sound, speakWithWebAPI]
  );

  const addMessage = useCallback(
    async (text: string) => {
      const newMessage: Message = {
        id: Date.now().toString(),
        text,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, newMessage]);
      setCurrentMessageIndex(messages.length);

      await playMessage(newMessage);
    },
    [messages.length, playMessage]
  );

  const navigateToMessage = useCallback(
    async (index: number) => {
      if (index >= 0 && index < messages.length) {
        setCurrentMessageIndex(index);
        await playMessage(messages[index]);
      }
    },
    [messages, playMessage]
  );

  const goToPreviousMessage = useCallback(() => {
    if (currentMessageIndex > 0) {
      navigateToMessage(currentMessageIndex - 1);
    }
  }, [currentMessageIndex, navigateToMessage]);

  const goToNextMessage = useCallback(() => {
    if (currentMessageIndex < messages.length - 1) {
      navigateToMessage(currentMessageIndex + 1);
    }
  }, [currentMessageIndex, messages.length, navigateToMessage]);

  const stopSpeaking = useCallback(async () => {
    if (Platform.OS === "web" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
    }
    setAvatarState("idle");
    setIsMouthOpen(false);
  }, [sound]);

  return useMemo(
    () => ({
      messages,
      currentMessageIndex,
      avatarState,
      isMouthOpen,
      addMessage,
      goToPreviousMessage,
      goToNextMessage,
      stopSpeaking,
    }),
    [
      messages,
      currentMessageIndex,
      avatarState,
      isMouthOpen,
      addMessage,
      goToPreviousMessage,
      goToNextMessage,
      stopSpeaking,
    ]
  );
});
