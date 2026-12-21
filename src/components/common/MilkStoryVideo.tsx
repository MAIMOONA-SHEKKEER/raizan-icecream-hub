"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Playback = "poster" | "playing" | "paused" | "ended" | "blocked" | "error";

export default function MilkStoryVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef(false);
  const intersectingRef = useRef(false);
  const startedRef = useRef(false);
  const userPausedRef = useRef(false);
  const endedRef = useRef(false);
  const failedRef = useRef(false);
  const reducedRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [playback, setPlayback] = useState<Playback>("poster");

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const load = () => {
      if (!video.hasAttribute("src")) {
        video.src = "/milk-to-magic/glaze.mp4";
        video.load();
      }
    };
    const attemptPlayback = () => {
      load();
      video.play().catch(() => {
        if (video.error) { failedRef.current = true; setPlayback("error"); }
        else if (intersectingRef.current && !userPausedRef.current) { failedRef.current = true; setPlayback("blocked"); }
      });
    };
    const updatePreference = () => {
      reducedRef.current = preference.matches;
      setReducedMotion(preference.matches);
      if (preference.matches) {
        video.pause();
        setPlayback("poster");
      } else if (visibleRef.current && !userPausedRef.current && !endedRef.current && !failedRef.current) {
        startedRef.current = true;
        attemptPlayback();
      }
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);

    const preloadObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reducedRef.current) {
        load();
        preloadObserver.disconnect();
      }
    }, { rootMargin: "300px" });
    preloadObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      intersectingRef.current = entry.isIntersecting;
      visibleRef.current = entry.intersectionRatio >= 0.4;
      if (visibleRef.current && !reducedRef.current && !userPausedRef.current && !endedRef.current && !failedRef.current) {
        startedRef.current = true;
        attemptPlayback();
      } else if (!entry.isIntersecting && startedRef.current && !video.paused) {
        video.pause();
      }
    }, { threshold: [0, 0.4] });
    visibilityObserver.observe(container);
    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.hasAttribute("src")) {
      video.src = "/milk-to-magic/glaze.mp4";
      video.load();
    }
    if (endedRef.current) video.currentTime = 0;
    endedRef.current = false;
    failedRef.current = false;
    startedRef.current = true;
    userPausedRef.current = false;
    video.play().catch(() => { failedRef.current = true; setPlayback(video.error ? "error" : "blocked"); });
  };

  const pause = () => {
    userPausedRef.current = true;
    videoRef.current?.pause();
  };

  const showPoster = playback === "poster" || playback === "blocked" || playback === "error";

  return (
    <div ref={containerRef} className="relative mt-8 aspect-square w-full overflow-hidden rounded-[2rem] bg-[#f8eee9]">
      <Image src="/milk-to-magic/poster.webp" alt="GLAZE ice cream, from milk to a finished treat" fill sizes="(max-width: 1024px) 90vw, 50vw" className="object-contain" />
      <video ref={videoRef} muted playsInline preload="none" poster="/milk-to-magic/poster.webp" aria-label="An animation of milk becoming GLAZE ice cream" className={`absolute inset-0 h-full w-full object-contain ${showPoster ? "opacity-0" : "opacity-100"}`} onPlaying={() => { if (!intersectingRef.current) videoRef.current?.pause(); else setPlayback("playing"); }} onPause={() => setPlayback((current) => current === "playing" ? "paused" : current)} onEnded={() => { endedRef.current = true; setPlayback("ended"); }} onError={() => { failedRef.current = true; setPlayback("error"); }} />
      {playback !== "error" && (playback !== "poster" || reducedMotion) && (
        <button type="button" onClick={playback === "playing" ? pause : play} aria-label={playback === "playing" ? "Pause milk to magic animation" : playback === "ended" ? "Replay milk to magic animation" : "Play milk to magic animation"} className="absolute bottom-4 right-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#583b32] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-700">
          {playback === "playing" ? "Pause" : playback === "ended" ? "Replay" : "Play"}
        </button>
      )}
    </div>
  );
}
