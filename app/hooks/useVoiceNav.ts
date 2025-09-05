"use client";
import { useRouter } from "next/navigation";

export default function useVoiceNav() {
  const router = useRouter();

  const handleVoiceCommand = (command: string) => {
    if (command.includes("home")) {
      router.push("/");
    } else if (command.includes("volunteer")) {
      router.push("/volunteers");
    } else if (command.includes("faq")) {
      router.push("/faq");
    } else {
      alert("Sorry, I didn’t understand. Try: 'Go Home' or 'Open FAQ'");
    }
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      handleVoiceCommand(transcript);
    };
  };

  return { startListening };
}
