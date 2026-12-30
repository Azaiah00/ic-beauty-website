"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Silent, looping 9:16 reel. Starts by itself, except for visitors who ask their device for less motion. */
export function BioReel({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // React doesn't always write the attribute, and phones only autoplay muted video
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
  }, []);
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-card bg-plum-900 ring-1 ring-brass/50">
      <video ref={ref} className="absolute inset-0 h-full w-full object-cover" src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        type="button"
        onClick={() => (ref.current?.paused ? ref.current.play().catch(() => {}) : ref.current?.pause())}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center text-bone"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-plum-950/70">
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5 translate-x-px" aria-hidden="true" />}
        </span>
      </button>
    </div>
  );
}
