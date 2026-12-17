"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

// A muted, looping video shown at its own aspect ratio (width fills the column, height follows the file).
// It only downloads and plays while on screen, and stays paused for people who ask for reduced motion.
// cover: fill a frame sized by the parent (object-cover), positioned with `focus`; otherwise keep the file's own ratio.
export function ShowcaseVideo({ src, label, className, cover = false, focus = "50% 50%" }: { src: string; label: string; className?: string; cover?: boolean; focus?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ratio, setRatio] = useState<string | undefined>(undefined);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      else { v.pause(); setPlaying(false); }
    }, { rootMargin: "120px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => undefined);
    else { v.pause(); setPlaying(false); }
  };

  return (
    <figure className={cn("group relative overflow-hidden bg-surface", className)} style={!cover && ratio ? { aspectRatio: ratio } : undefined}>
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth && v.videoHeight) setRatio(`${v.videoWidth} / ${v.videoHeight}`);
        }}
        className={cover ? "absolute inset-0 h-full w-full object-cover" : "block h-auto w-full"}
        style={cover ? { objectPosition: focus } : undefined}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center bg-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </figure>
  );
}
