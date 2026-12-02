"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "./use-media-query";

/*
  Fixed full-viewport backdrop behind the whole (single) page.

  - Desktop: React Bits "Gradient Waves" (WebGL2). Its light follows the
    cursor, the scene parallaxes with the mouse and a click makes a swell.
  - Phones / reduced-motion: a static CSS backdrop with a retro grid. The
    waves shader is a per-pixel raymarch, which is exactly the kind of work
    that made the phone version slow, so it never loads there. Flip
    WAVES_ON_MOBILE to try it on phones anyway.

  The shader chunk is loaded lazily (ssr: false), so it is not part of the
  initial JavaScript at all.
*/

const WAVES_ON_MOBILE = false;

const GradientWaves = dynamic(() => import("./react-bits/gradient-waves"), {
  ssr: false,
});

export function ArcadeBackground() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const showWaves = (isDesktop || WAVES_ON_MOBILE) && !reducedMotion;

  return (
    <div
      aria-hidden
      className="arcade-backdrop pointer-events-none fixed inset-0 z-0"
    >
      {/* Retro grid floor: the whole backdrop on phones, a faint base on desktop */}
      <div className={`arcade-grid absolute inset-0 ${showWaves ? "opacity-40" : ""}`} />

      {showWaves && (
        <div className="absolute inset-0">
          <GradientWaves
            horizonColor="#3b1fb8"
            waveColor="#00f3ff"
            crestColor="#ffffff"
            quality="low"
            dpr={1.25}
            speed={0.35}
            brightness={0.9}
            opacity={0.7}
            grain={0.12}
            parallaxStrength={0.6}
            mouseStrength={0.8}
          />
        </div>
      )}

      {/* Keeps text readable over the waves */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian-base/80 via-obsidian-base/20 to-obsidian-base/70" />
    </div>
  );
}
