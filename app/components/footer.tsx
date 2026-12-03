

const SOCIALS = [
  { label: "GITHUB", href: "https://github.com/axx1dev" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/axel-palacios-66a8aa118/" },
];

export function Footer() {
  return (
    <footer className="relative z-10 w-full py-6 px-margin-mobile md:px-margin-desktop border-t border-glass-edge bg-obsidian-base/80 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.1)] mb-24 md:mb-0">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 max-w-container-max mx-auto">
        <div className="flex items-center gap-3">
          <span className="logo-al h-10 w-10 text-[10px]" aria-hidden="true">
            AL
          </span>
          <p className="font-mono-ui text-mono-ui text-lavender-dust text-xs">
            ©2026 FULLSTACK_ENGINEER.ALL_RIGHTS_RESERVED.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 items-center">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-ui text-xs text-muted-violet hover:text-electric-cyan transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
