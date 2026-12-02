import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "../reveal";
import { SectionHeader } from "../section-header";
import {
  DEFAULT_CHIPS,
  DEFAULT_DESCRIPTION,
  PROJECTS,
  type Project,
} from "./projects-data";

/*
  Projects: character-select style grid. Each tile is a "player": the image
  (or placeholder) on top with a name plate, then the details panel.
  Hover / keyboard focus locks the yellow selection brackets on (CSS only).
*/

function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function ProjectTile({ project, index }: { project: Project; index: number }) {
  const isCyan = project.accent === "cyan";
  const accentText = isCyan ? "text-electric-cyan" : "text-lavender-dust";
  const chipClass = isCyan
    ? "bg-electric-cyan/10 text-electric-cyan border-electric-cyan/30"
    : "bg-lavender-dust/10 text-lavender-dust border-lavender-dust/30";

  return (
    <article
      tabIndex={0}
      style={{ "--frame": "var(--color-muted-violet)" } as CSSProperties}
      className="player-tile pixel-frame group flex h-full flex-col bg-surface-container/90 outline-none transition-transform duration-200 hover:-translate-y-1 hover:[--frame:var(--color-arcade-yellow)] focus-visible:[--frame:var(--color-arcade-yellow)]"
    >
      {/* Portrait */}
      <div className="relative aspect-video overflow-hidden bg-surface-container-low">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div
            aria-hidden
            className={`halftone absolute inset-0 flex items-center justify-center bg-gradient-to-br to-obsidian-base ${
              isCyan ? "from-electric-cyan/15" : "from-lavender-dust/15"
            }`}
          >
            <span
              className={`select-none font-headline-xl text-headline-xl ${
                isCyan ? "text-electric-cyan/30" : "text-lavender-dust/30"
              }`}
            >
              {initials(project.name)}
            </span>
          </div>
        )}

        <span className="absolute left-2 top-2 z-[2] bg-arcade-yellow px-1.5 py-1 font-label-caps text-[8px] leading-none text-obsidian-base">
          No.{String(index + 1).padStart(2, "0")}
        </span>
        {project.badge && (
          <span className="absolute right-2 top-2 z-[2] bg-arcade-red px-1.5 py-1 font-label-caps text-[8px] leading-none text-obsidian-base">
            {project.badge}
          </span>
        )}

        {/* Name plate */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian-base via-obsidian-base/80 to-transparent px-4 pb-3 pt-10">
          <h3
            className={`font-headline-md text-headline-md leading-none ${accentText}`}
          >
            {project.name}
          </h3>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-3 font-label-caps text-[8px] leading-relaxed text-muted-violet">
          {project.sector}
        </p>
        <p className="flex-1 font-body-md text-[14px] leading-relaxed text-on-surface-variant">
          {project.description ?? DEFAULT_DESCRIPTION}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {(project.chips ?? DEFAULT_CHIPS).map((chip) => (
            <li
              key={chip}
              className={`border px-2 py-1.5 font-label-caps text-[8px] leading-none ${chipClass}`}
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-[40px] md:py-[100px]"
    >
      <Reveal>
        <SectionHeader
          stage="Stage 01 · Player select"
          title="PROJECTS"
          accent=".LOG"
          intro="Brands and platforms where I led the frontend, from architecture to delivery."
        />
      </Reveal>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <li key={project.name}>
            <Reveal className="h-full" delay={(i % 3) * 0.06}>
              <ProjectTile project={project} index={i} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
