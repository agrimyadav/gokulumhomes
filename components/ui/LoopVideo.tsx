"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  /** Path without extension: expects .webm and .mp4 next to each other. Fills its (positioned) parent. */
  src: string;
  poster: string;
  className?: string;
  /** Hero video: autoplay and fetch straight away. */
  eager?: boolean;
  label?: string;
  /** `sizes` for the optimised poster image. */
  sizes?: string;
};

/**
 * Silent looping video that only plays while on screen. The poster sits
 * underneath and the video fades in once it is actually playing, so a
 * refused autoplay (Low Power Mode, reduced motion) just shows the still.
 */
export function LoopVideo({ src, poster, className, eager = false, label, sizes = "100vw" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    // React does not reliably render the `muted` attribute; iOS needs it to autoplay.
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className ?? ""}`}>
      <Image
        src={poster}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        priority={eager}
        quality={75}
        className="object-cover"
      />
      {!reduce && (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
          style={{ opacity: playing ? 1 : 0 }}
          muted
          loop
          playsInline
          autoPlay={eager}
          preload={eager ? "auto" : "metadata"}
          aria-label={label}
          aria-hidden={label ? undefined : true}
          onPlaying={() => setPlaying(true)}
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src={`${src}.webm`} type="video/webm" />
          <source src={`${src}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
