import type { ReactNode } from "react";

/*
  Shared arcade header for every section of the single page:
  "STAGE 0N" tag, slanted fighting-game title with a cyan suffix and an
  intro line with a cyan accent bar.
*/
export function SectionHeader({
  stage,
  title,
  accent,
  intro,
}: {
  stage: string;
  title: string;
  /** Rendered in cyan right after the title (e.g. ".LOG"). */
  accent?: string;
  intro: ReactNode;
}) {
  return (
    <header className="mb-12 md:mb-16">
      <div className="inline-flex items-center gap-3 mb-5">
        <span className="h-[3px] w-8 bg-arcade-yellow" />
        <span className="font-label-caps text-label-caps text-arcade-yellow">
          {stage}
        </span>
      </div>
      <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-6">
        <span className="title-arcade">
          {title}
          {accent && <span className="text-electric-cyan">{accent}</span>}
        </span>
      </h2>
      <p className="font-body-lg text-body-lg text-lavender-dust max-w-2xl border-l-4 border-electric-cyan pl-4">
        {intro}
      </p>
    </header>
  );
}
