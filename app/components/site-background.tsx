/*
  Fixed backdrop for every (site) page, taken from the mockup: deep navy with
  a soft purple glow on the right and a cyan one top-left, a crisp patch of
  Japanese waves (seigaiha) under the navbar on the left, a dot grid at the
  bottom-right and small HUD readouts on the sides.

  Server Component, CSS only: nothing animates and nothing ships JS.
  The decorative patch and the HUD text are hidden on phones to keep them light.
*/

export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 620px at 80% 38%, rgba(120,70,200,0.22), transparent 65%), radial-gradient(760px 520px at 4% -4%, rgba(0,243,255,0.07), transparent 62%), radial-gradient(700px 480px at 50% 112%, rgba(255,59,92,0.05), transparent 60%), #0a0c1e",
        }}
      />

      {/* Wave patch, left (crisp rectangle like the mockup) */}
      <div className="seigaiha absolute left-[1.25vw] top-[17vh] hidden h-[21vh] w-[6.25vw] border border-white/[0.07] opacity-[0.55] md:block" />

      {/* Dot grid, bottom-right */}
      <div className="dot-grid absolute bottom-[8%] right-[3%] hidden h-[18%] w-[18%] opacity-30 md:block" />

      {/* Side HUD readouts */}
      <div className="absolute left-[8.7vw] top-[17.5vh] hidden items-start gap-2 font-mono text-[10px] tracking-[0.12em] text-lavender-dust/55 md:flex [@media(max-height:700px)]:!hidden">
        <span className="h-[48px] w-px bg-lavender-dust/35" />
        <span className="pt-[6px]">cam [204, 313, 35%]</span>
      </div>
      <div className="absolute left-[1.4vw] top-[48vh] hidden h-[18vh] w-[3px] border-x border-lavender-dust/35 md:block" />
      <p className="absolute bottom-[8vh] left-[1.4vw] hidden font-mono text-[9px] tracking-[0.28em] text-lavender-dust/45 [writing-mode:vertical-rl] md:block">
        0880 · 2026 · AL-DEV
      </p>
      <p className="absolute bottom-3 right-6 hidden font-mono text-[10px] tracking-[0.18em] text-lavender-dust/50 md:block">
        154.15, 24.33
      </p>
    </div>
  );
}
