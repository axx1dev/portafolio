import type { CSSProperties } from "react";
import {
  MdTerminal,
  MdDataObject,
  MdWorkspaces,
  MdMessage,
} from "react-icons/md";
import GlitchText from "../react-bits/glitch-text";

/*
  Hero: "player 1 ready" screen.
  The entrance is CSS (`.arcade-in` keyframes), so it paints from the first
  frame. The name uses React Bits' GlitchText (glitches on hover).
*/

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

const NAME_SIZE = "clamp(2.6rem, 11vw, 6.5rem)";

export function Hero({ projectCount }: { projectCount: number }) {
  const stats = [
    { value: "10+", label: "Years exp." },
    { value: String(projectCount), label: "Projects" },
    { value: "LEAD", label: "Frontend" },
  ];

  return (
    <section
      id="home"
      className="relative scroll-mt-24 flex items-center min-h-[78vh] pt-[40px] pb-[40px] md:pt-[120px] md:pb-[60px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
    >
      {/* Anime speed lines radiating from the right */}
      <div aria-hidden className="speed-lines pointer-events-none absolute inset-0" />

      <div className="relative z-10 w-full space-y-8">
        <div className="arcade-in pixel-frame [--frame:var(--color-arcade-yellow)] inline-flex items-center gap-3 bg-obsidian-base/70 px-4 py-3">
          <MdTerminal className="text-electric-cyan" size={16} />
          <span className="font-label-caps text-label-caps text-arcade-yellow">
            1P
          </span>
          <span className="font-label-caps text-label-caps text-lavender-dust">
            Status: online <span className="blink text-terminal-green">●</span>
          </span>
        </div>

        <div className="arcade-in space-y-2" style={delay(0.1)}>
          <h1 className="sr-only">Axel López Palacios, Fullstack Engineer</h1>
          <div aria-hidden className="space-y-1">
            <GlitchText
              mode="slices"
              trigger="hover"
              intensity={0.7}
              offset={6}
              fontSize={NAME_SIZE}
              fontWeight={400}
              color="#ffffff"
              shadowColors={["#ff2e63", "#00f3ff"]}
              className="font-headline-xl"
            >
              AXEL LÓPEZ
            </GlitchText>
            <GlitchText
              mode="slices"
              trigger="hover"
              intensity={0.7}
              offset={6}
              fontSize={NAME_SIZE}
              fontWeight={400}
              color="#ffffff"
              shadowColors={["#ff2e63", "#00f3ff"]}
              className="font-headline-xl"
            >
              PALACIOS
            </GlitchText>
          </div>
          <p
            aria-hidden
            className="pt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-electric-cyan"
          >
            <span className="title-arcade title-arcade-cyan">
              FULLSTACK ENGINEER
            </span>
            <span className="terminal-cursor" />
          </p>
        </div>

        {/* RPG-style dialogue box */}
        <div
          className="arcade-in pixel-frame [--frame:var(--color-muted-violet)] relative max-w-2xl bg-surface-container/80 p-6 pt-8 backdrop-blur-sm"
          style={delay(0.25)}
        >
          <span className="absolute -top-3 left-4 bg-obsidian-base px-2 font-label-caps text-label-caps text-electric-cyan">
            ▶ Player profile
          </span>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Fullstack developer with more than 10 years of experience in the design, development and implementation of software solutions. Specialized in backend and frontend architectures, as well as efficient deployments. Uses design patterns to optimize code and solve technical challenges. Strong knowledge in agile methodologies, especially Scrum, to ensure best practices, effective collaboration and high quality project delivery.
          </p>
        </div>

        <dl className="arcade-in grid max-w-2xl grid-cols-3 gap-3" style={delay(0.35)}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="halftone pixel-frame [--frame:var(--color-glass-edge)] bg-surface-container/70 p-3 text-center"
            >
              <dt className="mb-2 font-label-caps text-[8px] leading-none text-lavender-dust">
                {stat.label}
              </dt>
              <dd className="font-headline-md text-headline-md text-electric-cyan">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="arcade-in flex flex-wrap gap-4 pt-2" style={delay(0.45)}>
          <a
            href="#work"
            className="pixel-frame [--frame:#000] flex items-center gap-2 bg-electric-cyan px-6 py-4 font-label-caps text-label-caps text-obsidian-base transition-transform hover:-translate-y-0.5"
          >
            <MdDataObject size={16} />
            Tech stack
          </a>
          <a
            href="#projects"
            className="pixel-frame [--frame:var(--color-lavender-dust)] flex items-center gap-2 bg-obsidian-base/60 px-6 py-4 font-label-caps text-label-caps text-lavender-dust transition-all hover:-translate-y-0.5 hover:[--frame:var(--color-arcade-yellow)] hover:text-arcade-yellow"
          >
            <MdWorkspaces size={16} />
            Projects
          </a>
          <a
            href="#contact"
            className="pixel-frame [--frame:#000] flex items-center gap-2 bg-arcade-yellow px-6 py-4 font-label-caps text-label-caps text-obsidian-base transition-transform hover:-translate-y-0.5"
          >
            <MdMessage size={16} />
            Insert coin
          </a>
        </div>
      </div>
    </section>
  );
}
