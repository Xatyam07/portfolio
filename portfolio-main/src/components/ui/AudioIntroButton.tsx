"use client";

import { useState, useEffect } from "react";
import { Volume2, VolumeX, Pause } from "lucide-react";

const INTRO_SCRIPT =
  "Hey, I'm Satyam Mishra — a Full Stack Developer, AI Developer, Cybersecurity enthusiast, and Founder of VenueVerse. From Next.js and FastAPI platforms to real-time Kotlin Android apps with WebRTC, I build software that ships end to end.";

export function AudioIntroButton() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const togglePlay = () => {
    if (typeof window === "undefined") return;

    if (playing) {
      window.speechSynthesis?.cancel();
      setPlaying(false);
      return;
    }

    // Use Web Speech API synthesis (personalized for Satyam Mishra)
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(INTRO_SCRIPT);
      utterance.rate = 0.98;
      utterance.pitch = 1.0;
      utterance.volume = muted ? 0 : 1;
      utterance.onend = () => setPlaying(false);
      utterance.onerror = () => setPlaying(false);
      setPlaying(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !muted;
    setMuted(next);
    if (playing && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setPlaying(false);
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ff5500]/40 bg-[#0a0a0f]/75 px-3.5 py-2 backdrop-blur-md">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pause audio introduction" : "Listen to audio introduction"}
        className="inline-flex items-center gap-2 font-mono text-xs text-[#f5f2ea] hover:text-[#ff5500] transition-colors cursor-pointer"
      >
        {playing ? (
          <>
            <Pause size={13} className="text-[#ff5500]" />
            <span>Playing Intro</span>
          </>
        ) : (
          <>
            <span>Listen Intro</span>
            <Volume2 size={13} className="text-[#ff5500]" />
          </>
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute audio introduction" : "Mute audio introduction"}
        className="ml-1 rounded-full p-1 text-[#f5f2ea]/60 hover:text-[#f5f2ea] transition-colors cursor-pointer"
      >
        {muted ? <VolumeX size={12} /> : null}
      </button>
    </div>
  );
}
