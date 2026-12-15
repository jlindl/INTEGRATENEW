"use client";

/**
 * OfferVideo: the 27 for 2027 film on /free-website. It shows the thumbnail
 * with a play button and loads the video only when someone presses play, so
 * the page stays quick. It plays with sound and the browser's own controls,
 * then goes back to the thumbnail at the end. Subtitles are burned in.
 */
import Image from "next/image";
import { useRef, useState } from "react";

export function OfferVideo({ src, poster, label, length }: { src: string; poster: string; label: string; length: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setPlaying(true);
    v.focus({ preventScroll: true });
    v.play().catch((err: unknown) => {
      // The controls are showing by now, so a blocked start can still be played by hand.
      console.warn("Offer video did not start", err);
    });
  };

  const reset = () => {
    const v = ref.current;
    if (document.fullscreenElement) void document.exitFullscreen();
    if (v) v.currentTime = 0;
    setPlaying(false);
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.25rem] border border-line bg-carbon shadow-lift sm:rounded-[1.75rem]">
      <video
        ref={ref}
        src={src}
        playsInline
        preload="none"
        controls={playing}
        onEnded={reset}
        tabIndex={playing ? 0 : -1}
        aria-label={label}
        className="absolute inset-0 h-full w-full object-contain"
      />
      {!playing && (
        <button type="button" onClick={play} data-light aria-label={`Play video: ${label}`} className="fw-poster group absolute inset-0 h-full w-full cursor-pointer">
          <Image src={poster} alt="" fill sizes="(min-width: 1152px) 1088px, 100vw" className="object-cover" />
          <span className="fw-magnet absolute inset-x-0 bottom-[9%] flex justify-center sm:bottom-[8%]">
            <span className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-paper px-5 py-2.5 text-[0.95rem] font-semibold text-ink shadow-lg transition-transform duration-300 group-hover:scale-[1.04] sm:px-7 sm:py-4 sm:text-[1.05rem]">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />
              </svg>
              Watch the video
              <span className="font-mono text-[0.78rem] font-normal text-ink-3">{length}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
