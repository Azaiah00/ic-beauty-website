"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

/**
 * Looping 9:16 trailer with sound (Azaiah, 2026-12-30).
 * It tries to start with sound on. Phones and most browsers block that until the visitor taps, so when it's
 * blocked it plays muted and shows "Tap for sound". Turning sound on the first time restarts the trailer, so the
 * voiceover makes sense. It pauses when the visitor leaves the tab, so it never talks over a YouTube video.
 */
export function BioReel({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const heard = useRef(false); // has it played with sound yet?
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const setSound = useCallback((on: boolean) => {
    const v = ref.current;
    if (!v) return;
    v.muted = !on;
    setMuted(!on);
    if (on) {
      if (!heard.current) v.currentTime = 0;
      heard.current = true;
      v.play().catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    }
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let resume = false;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.muted = false;
      v.play().then(
        () => {
          heard.current = true;
          setMuted(v.muted); // started with sound on: show the mute button
        },
        () => {
          v.muted = true;
          v.play().catch(() => {});
        },
      );
    }
    const onVis = () => {
      if (document.hidden) {
        resume = !v.paused;
        v.pause();
      } else if (resume) v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-card bg-plum-900 ring-1 ring-brass/50">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        src={src}
        poster={poster}
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onClick={() => setSound(ref.current?.muted ?? true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      <button type="button" onClick={() => setSound(ref.current?.muted ?? true)} aria-label={muted ? "Turn sound on" : "Mute video"} className="absolute bottom-0 left-0 flex h-11 min-w-11 items-center pl-2">
        <span className={`flex h-8 items-center justify-center gap-1.5 rounded-full text-[0.78rem] font-semibold leading-none shadow-md shadow-black/40 ${muted ? "bg-brass-soft px-3 text-plum-950" : "w-8 bg-plum-950/75 text-bone"}`}>
          {muted ? <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
          {muted && <span>Tap for sound</span>}
        </span>
      </button>
      <button type="button" onClick={() => (ref.current?.paused ? ref.current.play().catch(() => {}) : ref.current?.pause())} aria-label={playing ? "Pause video" : "Play video"} className="absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center text-bone">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-plum-950/75">
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5 translate-x-px" aria-hidden="true" />}
        </span>
      </button>
    </div>
  );
}
