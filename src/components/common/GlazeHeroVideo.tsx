"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Playback = "poster" | "playing" | "paused" | "ended" | "blocked" | "error";

export default function GlazeHeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const startedRef = useRef(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playback, setPlayback] = useState<Playback>("poster");

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setMotionAllowed(!preference.matches);
      if (preference.matches) videoRef.current?.pause();
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!motionAllowed || !containerRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || startedRef.current) return;
      startedRef.current = true;
      videoRef.current?.play().catch(() => setPlayback("blocked"));
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [motionAllowed]);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playback === "ended") video.currentTime = 0;
    video.play().catch(() => setPlayback("blocked"));
  };

  const showPoster = !motionAllowed || playback === "poster" || playback === "blocked" || playback === "error";

  return (
    <div ref={containerRef} className="relative mx-auto aspect-[2/3] w-full max-w-[460px] overflow-hidden rounded-[2rem] bg-[#fbf1e9] shadow-[0_12px_35px_rgba(97,58,45,0.08)]">
      <Image src="/glaze-hero/GLAZE-Poster.webp" alt="GLAZE ice cream logo" fill priority sizes="(max-width: 1024px) 90vw, 460px" className="object-contain" />
      {motionAllowed && (
        <video ref={videoRef} muted playsInline preload="metadata" poster="/glaze-hero/GLAZE-Poster.webp" aria-label="Milk transforms into ice cream and the GLAZE logo" className={`absolute inset-0 h-full w-full object-contain ${showPoster ? "opacity-0" : "opacity-100"}`} onPlaying={() => setPlayback("playing")} onPause={() => setPlayback((current) => current === "playing" ? "paused" : current)} onEnded={() => setPlayback("ended")} onError={() => setPlayback("error")}>
          <source src="/glaze-hero/GLAZE-Homepage.mp4" type="video/mp4" />
        </video>
      )}
      {motionAllowed && playback !== "poster" && playback !== "error" && (
        <button type="button" onClick={playback === "playing" ? () => videoRef.current?.pause() : play} aria-label={playback === "playing" ? "Pause animation" : playback === "paused" ? "Resume animation" : "Replay animation"} className="absolute bottom-4 right-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#583b32] shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-700">
          {playback === "playing" ? "Pause" : playback === "paused" ? "Resume" : "Replay"}
        </button>
      )}
    </div>
  );
}
