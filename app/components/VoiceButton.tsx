"use client";
import React from "react";
import { Mic } from "lucide-react";
import useVoiceNav from "../hooks/useVoiceNav";

const VoiceButton: React.FC = () => {
  const { startListening } = useVoiceNav();

  return (
    <button
      onClick={startListening}
      className="fixed bottom-5 right-5 p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition pointer"
    >
      <Mic className="h-10 w-10" />
    </button>
  );
};

export default VoiceButton;
