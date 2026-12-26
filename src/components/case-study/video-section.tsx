"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { VideoSection as VideoSectionData } from "@/types";

/** Silent loop that plays only while on screen, and stays paused once asked to. */
export function VideoSection({ section }: { section: VideoSectionData }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [poster] = section.images;
  const wanted = choice ? choice === "play" : !reduced;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Autoplay can be refused (low power mode, say); the button still works.
        if (entry.isIntersecting && wanted) element.play().catch(() => setPlaying(false));
        else element.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [wanted]);

  const label = playing ? "Pause" : "Play";
  return (
    <div className="relative bg-well">
      <video
        ref={video}
        src={section.video}
        poster={poster.src}
        width={poster.width}
        height={poster.height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={poster.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block aspect-video w-full object-cover"
      />
      <button
        type="button"
        data-cursor={label}
        aria-label={`${label} video`}
        onClick={() => setChoice(playing ? "pause" : "play")}
        className="group absolute inset-0"
      >
        <span className="label absolute right-3 bottom-3 bg-paper px-1.5 py-1 opacity-0 transition-opacity group-focus-visible:opacity-100 pointer-coarse:opacity-100">
          {label}
        </span>
      </button>
    </div>
  );
}
