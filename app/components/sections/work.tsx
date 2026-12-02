import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { MdCode, MdTerminal, MdDns, MdCloud, MdLocationOn } from "react-icons/md";
import { Reveal } from "../reveal";
import { SectionHeader } from "../section-header";
import {
  BACKEND,
  BUILD_TOOLS,
  CLOUD_DEVOPS,
  DATABASES,
  DATA_LAYER,
  EXPERIENCE,
  FRONTEND,
  LANGUAGES,
  METHODOLOGIES,
  STYLING,
} from "./experience-data";

/*
  Work/CV: the tech stack as "inventory" panels, then the execution history
  as numbered stages (newest = highest stage). Data lives in experience-data.ts.
*/

type Tone = "plain" | "cyan" | "violet";

type Panel = {
  title: string;
  items: string[];
  wide?: boolean;
  tone: Tone;
  icon?: IconType;
  iconClass?: string;
  /** Render as a bulleted list instead of chips. */
  list?: boolean;
  /** Chip text to highlight in cyan. */
  highlight?: string;
};

const PANELS: Panel[] = [
  { title: "LANGUAGES", items: LANGUAGES, tone: "plain", icon: MdCode, iconClass: "text-electric-cyan", highlight: "TypeScript" },
  { title: "FRONTEND_FRAMEWORKS_AND_LIBRARIES", items: FRONTEND, tone: "plain", icon: MdTerminal, iconClass: "text-electric-cyan" },
  { title: "BACKEND_FRAMEWORKS_AND_LIBRARIES", items: BACKEND, tone: "plain", wide: true, icon: MdDns, iconClass: "text-lavender-dust" },
  { title: "STYLING_ENGINE", items: STYLING, tone: "plain", list: true },
  { title: "BUILD_TOOLS", items: BUILD_TOOLS, tone: "plain" },
  { title: "DATA_LAYER", items: DATA_LAYER, tone: "violet" },
  { title: "DATABASES", items: DATABASES, tone: "plain" },
  { title: "CLOUD_DEVOPS_SECURITY", items: CLOUD_DEVOPS, tone: "cyan", wide: true, icon: MdCloud, iconClass: "text-electric-cyan" },
  { title: "TOOLS_METHODOLOGIES", items: METHODOLOGIES, tone: "violet", wide: true },
];

const CHIP: Record<Tone, string> = {
  plain: "border-glass-edge text-on-surface bg-obsidian-base/50",
  cyan: "border-electric-cyan/30 text-electric-cyan bg-electric-cyan/5",
  violet: "border-lavender-dust/30 text-lavender-dust bg-secondary-container/10",
};

function SubHeading({ children }: { children: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <h3 className="font-headline-md text-headline-md text-electric-cyan">
        {children}
      </h3>
      <div className="h-[3px] flex-1 bg-gradient-to-r from-electric-cyan to-transparent" />
    </div>
  );
}

function StatPanel({ panel }: { panel: Panel }) {
  const Icon = panel.icon;
  return (
    <section
      style={{ "--frame": "var(--color-glass-edge)" } as CSSProperties}
      className="pixel-frame relative h-full overflow-hidden bg-surface-container-low/90 p-6 transition-colors hover:[--frame:var(--color-lavender-dust)] md:p-8"
    >
      {Icon && (
        <div className="absolute right-0 top-0 p-4 opacity-10">
          <Icon className={panel.iconClass} size={60} />
        </div>
      )}
      <h4 className="mb-6 font-label-caps text-label-caps text-muted-violet">
        ▶ {panel.title}
      </h4>
      {panel.list ? (
        <ul className="space-y-3">
          {panel.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 font-mono-ui text-mono-ui text-on-surface"
            >
              <span className="text-electric-cyan">&gt;</span> {item}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-wrap gap-3">
          {panel.items.map((item) => (
            <li
              key={item}
              className={`max-w-full break-words border px-4 py-2 font-mono-ui text-mono-ui ${
                item === panel.highlight ? CHIP.cyan : CHIP[panel.tone]
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-[40px] md:py-[100px]"
    >
      <Reveal>
        <SectionHeader
          stage="Stage 02 · Inventory"
          title="WORK"
          accent="/CV"
          intro="FullStack Engineer | Frontend Architecture & Robust Backends Built for Precision."
        />
      </Reveal>

      {/* ---------------- TECH STACK ---------------- */}
      <div className="mb-24 md:mb-32">
        <Reveal>
          <SubHeading>TECH_STACK.json</SubHeading>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {PANELS.map((panel, i) => (
            <Reveal
              key={panel.title}
              delay={(i % 2) * 0.06}
              className={`h-full ${panel.wide ? "md:col-span-12" : "md:col-span-6"}`}
            >
              <StatPanel panel={panel} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* ---------------- EXECUTION HISTORY ---------------- */}
      <div>
        <Reveal>
          <SubHeading>EXECUTION_HISTORY.log</SubHeading>
        </Reveal>

        <div className="relative space-y-8 overflow-hidden before:absolute before:inset-0 before:ml-[15px] before:h-full before:w-[3px] before:-translate-x-px before:bg-glass-edge md:before:mx-auto md:before:translate-x-0">
          {EXPERIENCE.map((item, i) => {
            const isCyan = item.accent === "cyan";
            const Icon = item.icon;
            const stage = EXPERIENCE.length - i;
            const isCurrent = item.period.includes("PRESENT");
            return (
              <Reveal
                key={`${item.company}-${item.period}`}
                delay={0.04}
                className={`group relative flex items-center justify-between md:justify-normal ${
                  i % 2 === 0 ? "" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center border-2 bg-obsidian-base transition-transform duration-300 group-hover:scale-125 md:order-1 ${
                    i % 2 === 0 ? "md:-translate-x-1/2" : "md:translate-x-1/2"
                  } ${
                    isCyan
                      ? "border-electric-cyan text-electric-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                      : "border-lavender-dust text-lavender-dust shadow-[0_0_15px_rgba(178,152,220,0.2)]"
                  }`}
                >
                  <Icon size={14} />
                </div>

                <article
                  style={
                    {
                      "--frame": isCyan
                        ? "var(--color-electric-cyan)"
                        : "var(--color-muted-violet)",
                    } as CSSProperties
                  }
                  className="pixel-frame w-[calc(100%-3rem)] bg-surface-container/90 p-6 md:w-[calc(50%-2rem)]"
                >
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="bg-arcade-yellow px-2 py-1.5 font-label-caps text-[8px] leading-none text-obsidian-base">
                      Stage {String(stage).padStart(2, "0")}
                    </span>
                    {isCurrent && (
                      <span className="blink bg-arcade-red px-2 py-1.5 font-label-caps text-[8px] leading-none text-obsidian-base">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h5 className="font-headline-md text-headline-md text-on-surface">
                        {item.role}
                      </h5>
                      <p className="font-mono-ui text-mono-ui text-muted-violet">
                        {item.company}
                      </p>
                      <p className="mt-1 flex items-center gap-1 font-mono-ui text-mono-ui text-on-surface-variant/70">
                        <MdLocationOn size={14} />
                        {item.location}
                      </p>
                    </div>
                    <span className="whitespace-nowrap border border-glass-edge bg-lavender-dust/5 px-2 py-1.5 font-label-caps text-[8px] leading-none text-lavender-dust">
                      {item.period}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 font-body-md text-body-md text-on-surface-variant"
                      >
                        <span
                          className={
                            isCyan
                              ? "shrink-0 text-electric-cyan"
                              : "shrink-0 text-lavender-dust"
                          }
                        >
                          &gt;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
