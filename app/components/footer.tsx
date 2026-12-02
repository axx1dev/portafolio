import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import type { IconType } from "react-icons";

/*
  Footer: a slim HUD status bar instead of a tall block, so the home page
  (hero + footer) fits in a single screen. Monogram and credits on the left,
  system status in the middle (large screens), social links as HUD chips on
  the right. Server Component, no JavaScript.
*/

type Social = { label: string; href: string; Icon: IconType };

const SOCIALS: Social[] = [
  { label: "GITHUB", href: "https://github.com/axx1dev", Icon: FaGithub },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/axel-palacios-66a8aa118/",
    Icon: FaLinkedinIn,
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 mb-24 border-t border-glass-edge bg-obsidian-base/70 px-margin-mobile backdrop-blur-md md:mb-0 md:px-[2.5vw]">
      {/* Glowing top edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-electric-cyan/60 to-transparent"
      />

      <div className="mx-auto flex max-w-[1800px] flex-col items-center gap-4 py-4 md:flex-row md:justify-between md:gap-6 md:py-[clamp(8px,1.4vh,14px)]">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full border border-electric-cyan/60 text-[11px] font-semibold tracking-[0.1em] text-electric-cyan shadow-[0_0_12px_rgba(0,243,255,0.3),inset_0_0_8px_rgba(0,243,255,0.12)]"
          >
            AL
          </span>
          <div className="leading-tight">
            <p className="font-label-caps text-label-caps text-lavender-dust">
              AXEL_PALACIOS
            </p>
            <p className="mt-1 font-mono-ui text-[11px] text-muted-violet">
              © 2026 FULLSTACK_ENGINEER
            </p>
          </div>
        </div>

        <p className="hidden items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-lavender-dust/70 lg:flex">
          <span className="size-2 rounded-full bg-[#2dff7a] shadow-[0_0_8px_#2dff7a]" />
          ALL SYSTEMS ONLINE
          <span aria-hidden lang="ja" className="jp text-[11px] text-lavender-dust/45">
            ご覧いただきありがとうございます
          </span>
        </p>

        <ul className="flex items-center gap-4">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-corners hud-violet flex items-center gap-2 bg-lavender-dust/5 px-4 py-2 font-label-caps text-[11px] text-lavender-dust transition-all [--hud-c:6px] hover:bg-electric-cyan/10 hover:text-electric-cyan hover:[--hud:var(--color-electric-cyan)]"
              >
                <Icon size={14} aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
