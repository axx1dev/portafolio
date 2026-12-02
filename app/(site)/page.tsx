import type { CSSProperties } from "react";
import { MdDataObject, MdTerminal } from "react-icons/md";
import { HeroArt } from "../components/hero-art";
import { HeroGhost } from "../components/hero-ghost";
import { HudButton } from "../components/hud-button";

/*
  Home: the CV summary hero, built from the approved mockup.

  Server Component: the entrance animations are CSS (`.rise`), so the text is
  painted from the first HTML and no animation library is needed on this page.
  The katakana lines are decorative (aria-hidden) translations of the title.
  Layout follows the mockup: content starts at ~11.7% of the width and the
  illustration bleeds off the right edge of the screen.
*/

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col px-margin-mobile pb-[40px] pt-[40px] md:pb-3 md:pl-[11.7vw] md:pr-[4vw] md:pt-[clamp(76px,9.2vh,92px)]">
      <section className="relative flex min-h-[70vh] flex-1 flex-col justify-center md:min-h-0">
        <HeroGhost />

        {/* Illustration: bleeds off the right edge on desktop, below the text on phones */}
        <div
          className="fade-in order-last mx-auto mt-12 w-full max-w-[420px] md:absolute md:-right-[4vw] md:top-1/2 md:order-none md:mx-0 md:mt-0 md:w-[min(37.5vw,calc((100svh_-_150px)*0.92))] md:max-w-none md:-translate-y-1/2"
          style={delay(0.2)}
        >
          <HeroArt />
        </div>

        <div className="relative z-10 space-y-7 md:space-y-[clamp(6px,1.8vh,28px)]">
          <div
            className="rise cut-bl inline-flex items-center gap-3 border border-white/10 bg-white/[0.04] px-5 py-3 backdrop-blur-sm md:py-[clamp(6px,1.4vh,14px)]"
            style={delay(0)}
          >
            <span className="size-3 rounded-full bg-[#2dff7a] shadow-[0_0_12px_#2dff7a,0_0_24px_rgba(45,255,122,0.5)]" />
            <span className="font-label-caps text-label-caps text-[#c9cbe6]">
              STATUS: ONLINE
            </span>
          </div>

          <div className="rise" style={delay(0.1)}>
            <p
              aria-hidden
              lang="ja"
              className="jp mb-1 text-[15px] text-white/85 md:mb-0 md:ml-[23%] md:text-[clamp(14px,min(2.4vw,4.2vh),50px)]"
            >
              アクセル・ロペス・パラシオス
            </p>
            <h1 className="w-full font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile text-white md:text-[clamp(30px,min(5.3vw,9.4vh),92px)] md:font-extrabold md:leading-[1.04] md:tracking-[-0.04em]">
              <span className="inline-block">AXEL LÓPEZ PALACIOS:</span>
              <br />
              <span className="neon-cyan relative inline-block text-electric-cyan">
                {/* Light streak that flares out to the left of the second line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-[9%] top-1/2 hidden h-[3px] w-[22%] -translate-y-1/2 bg-gradient-to-r from-transparent via-electric-cyan to-transparent blur-[2px] md:block"
                />
                FULLSTACK{" "}
                <span className="whitespace-nowrap">
                  ENGINEER
                  <span
                    aria-hidden
                    className="terminal-cursor ml-[0.18em] align-baseline"
                    style={{ width: "0.2em", height: "0.2em" }}
                  />
                </span>
              </span>
            </h1>
            <p
              aria-hidden
              lang="ja"
              className="jp mt-2 text-[15px] text-electric-cyan/90 md:-mt-2 md:ml-[38%] md:text-[clamp(13px,min(1.85vw,3.4vh),38px)]"
            >
              フルスタックエンジニア
            </p>
          </div>

          <p
            className="rise max-w-[min(100%,46rem)] md:max-w-[min(46rem,49vw)] border-l-2 border-muted-violet pl-6 font-body-lg text-body-lg text-on-surface-variant md:text-[clamp(12px,min(1.35vw,2.5vh),21px)] md:leading-[1.5]"
            style={delay(0.25)}
          >
            Fullstack developer with more than 10 years of experience in the design, development and implementation of software solutions. Specialized in backend and frontend architectures, as well as efficient deployments. Uses design patterns to optimize code and solve technical challenges. Strong knowledge in agile methodologies, especially Scrum, to ensure best practices, effective collaboration and high quality project delivery.
            <span className="terminal-cursor" />
          </p>

          <div className="rise flex flex-wrap gap-x-5 gap-y-6 pt-4 md:pt-[clamp(0px,1vh,12px)]" style={delay(0.4)}>
            <HudButton href="/work-cv" tone="cyan">
              <MdDataObject size={19} />
              TECH_STACK.json
            </HudButton>
            <HudButton href="/hobbies" tone="violet">
              <MdTerminal size={19} />
              HOBBIES.LOG
            </HudButton>
          </div>
        </div>
      </section>
    </main>
  );
}
