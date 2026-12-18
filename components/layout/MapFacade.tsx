"use client";

import { useState } from "react";
import { site } from "@/content/site";

/**
 * A quiet drawn map that only becomes a live Google Map when asked for, so
 * nothing third-party loads until the visitor wants it.
 */
export function MapFacade() {
  const [live, setLive] = useState(false);
  const q = encodeURIComponent(site.contact.mapQuery);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/12 bg-espresso-2 lg:aspect-[5/4]">
      {live ? (
        <iframe
          title="Map: Gokulum Homes, 8 Bodhi Marg, DLF Phase I, Gurugram"
          src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_sepia(0.25)_contrast(0.95)_brightness(0.92)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <svg aria-hidden viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-mist/25">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M-10 70 C 80 60, 160 110, 410 90" />
              <path d="M-10 210 C 120 190, 220 240, 410 220" strokeWidth="2.2" />
              <path d="M60 -10 L 90 330" />
              <path d="M180 -10 C 170 120, 200 200, 190 330" strokeWidth="2.2" />
              <path d="M300 -10 L 320 330" />
              <path d="M-10 140 L 410 150" />
              <path d="M240 150 C 260 170, 290 175, 410 170" />
              <rect x="100" y="80" width="60" height="50" />
              <rect x="210" y="85" width="70" height="55" />
              <rect x="100" y="230" width="70" height="60" />
              <rect x="215" y="235" width="80" height="50" />
              <rect x="330" y="80" width="50" height="60" />
              <rect x="20" y="230" width="30" height="60" />
            </g>
          </svg>
          <div className="absolute left-[48%] top-[47%] -translate-x-1/2 -translate-y-full">
            <span className="block size-3 rounded-full bg-amber ring-8 ring-amber/15" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-5">
            <span className="text-small text-mist">8, Bodhi Marg · DLF Phase I</span>
            <div className="flex gap-3">
              <button type="button" onClick={() => setLive(true)} className="btn btn-ghost min-h-11 px-4 text-ivory">
                Show map
              </button>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${q}`}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost min-h-11 px-4 text-ivory"
              >
                Directions
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
