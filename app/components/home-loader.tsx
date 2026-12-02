"use client";

import { useEffect, useRef, useState } from "react";

/*
  Arcade "NOW LOADING" screen for the first load of the page.

  The loader is part of the server HTML, so it covers the page from the very
  first frame. Progress is tied to real loading milestones with a slow
  trickle in between:
    hydrated -> 35%, web fonts ready -> 65%, window "load" -> 100%.
  Then it fades out and unmounts.

  Before JavaScript runs, a CSS animation (`.home-loader-boot`) eases the bar
  toward ~30% so it never looks frozen on a slow phone; on hydration we read
  where the bar visually is, cancel that animation and continue from there.
  The bar and % are written straight to the DOM, so progress updates don't
  re-render React.

  Safety nets: a 10s JS timeout, and a CSS failsafe in globals.css that hides
  the loader after 12s even if JavaScript never runs.
*/

const LOADER_ID = "home-loader";
const MAX_WAIT = 10_000;
const TRICKLE_CAP = 90;

type Phase = "loading" | "leaving" | "done";

export function HomeLoader() {
  const [phase, setPhase] = useState<Phase>("loading");

  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const value = valueRef.current;
    const root = rootRef.current;
    if (!bar || !value || !root) return;

    let current = 0;
    let finished = false;

    const render = (pct: number) => {
      current = pct;
      bar.style.transform = `scaleX(${pct / 100})`;
      const rounded = Math.round(pct);
      value.textContent = `${rounded}%`;
      root.setAttribute("aria-valuenow", String(rounded));
    };

    // Hand-off from the pre-hydration CSS creep.
    const transform = getComputedStyle(bar).transform;
    const booted =
      transform && transform !== "none"
        ? new DOMMatrixReadOnly(transform).a * 100
        : 0;
    bar.classList.remove("home-loader-boot");
    bar.style.transition = "transform 350ms ease-out";
    render(booted);

    const bump = (pct: number) => {
      if (!finished && pct > current) render(pct);
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      render(100);
      window.setTimeout(() => setPhase("leaving"), 450);
    };

    bump(35); // hydrated
    document.fonts?.ready.then(() => bump(65));

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    // Keep creeping forward between milestones so it never looks frozen.
    const trickle = window.setInterval(() => {
      if (current < TRICKLE_CAP) bump(current + (TRICKLE_CAP - current) * 0.08);
    }, 300);
    const failsafe = window.setTimeout(finish, MAX_WAIT);

    return () => {
      window.clearInterval(trickle);
      window.clearTimeout(failsafe);
      window.removeEventListener("load", finish);
    };
  }, []);

  // Unmount after the fade-out transition.
  useEffect(() => {
    if (phase !== "leaving") return;
    const id = window.setTimeout(() => setPhase("done"), 500);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      id={LOADER_ID}
      className={`home-loader-failsafe fixed inset-0 z-[200] flex items-center justify-center bg-obsidian-base transition-opacity duration-500 ${
        phase === "leaving" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <noscript>
        <style>{`#${LOADER_ID}{display:none}`}</style>
      </noscript>

      <div
        ref={rootRef}
        role="progressbar"
        aria-label="Loading"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        className="w-72 md:w-96"
      >
        <p className="font-label-caps text-label-caps text-arcade-yellow mb-6 text-center">
          Player 1 <span className="blink">ready</span>
        </p>

        <div className="flex items-end justify-between mb-3">
          <span className="font-label-caps text-label-caps text-electric-cyan">
            Now loading
          </span>
          <span
            ref={valueRef}
            className="font-label-caps text-label-caps text-lavender-dust tabular-nums"
          />
        </div>

        {/* Segments are drawn on the fixed track (not the scaled bar) so they never stretch. */}
        <div className="loader-segments pixel-frame [--frame:var(--color-muted-violet)] relative h-5 w-full overflow-hidden bg-surface-container-highest">
          <div
            ref={barRef}
            className="home-loader-boot absolute inset-0 origin-left bg-electric-cyan shadow-[0_0_12px_#00f3ff]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}
