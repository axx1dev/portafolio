"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import type { IconType } from "react-icons";
import { HudButton } from "./hud-button";
import {
  MdTerminal,
  MdBiotech,
  MdFitnessCenter,
  MdMessage,
} from "react-icons/md";

/*
  Navigation for the whole journey, in the Tokyo-dev HUD style:
  circular "AL" monogram on the left, centred links with a red brush-stroke
  under the active one, and a HUD-framed "Connect" button on the right.

  Performance notes:
  - Uses `m.*` under the (site) MotionProvider (LazyMotion).
  - The mobile bottom nav is a plain <nav> with a CSS entrance
    (`.nav-rise` in globals.css). With framer-motion its server HTML started
    at opacity:0 and stayed invisible until the JS hydrated, which is what
    made the mobile icons appear so late.
*/

type NavItem = {
  label: string;
  href: string;
  icon: IconType;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: MdTerminal },
  { label: "Hobbies", href: "/hobbies", icon: MdBiotech },
  { label: "Work/CV", href: "/work-cv", icon: MdFitnessCenter },
  { label: "Contact", href: "/contact", icon: MdMessage },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Hand-drawn red underline for the active link. */
function BrushStroke() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 80 8"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-2 left-[-6%] h-2 w-[112%] drop-shadow-[0_0_6px_rgba(255,59,92,0.8)]"
    >
      <path
        d="M2 5.5 C 14 1.5, 30 7, 46 3.2 S 68 5, 78 2.8"
        fill="none"
        stroke="#ff3b5c"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname() ?? "/";

  return (
    <>
      {/* TopAppBar — Desktop */}
      <m.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 hidden items-center border-b border-glass-edge bg-obsidian-base/70 px-margin-desktop py-4 backdrop-blur-md md:grid md:grid-cols-[1fr_auto_1fr]"
      >
        <Link
          href="/"
          aria-label="Axel López Palacios, home"
          className="grid size-11 place-items-center justify-self-start rounded-full border border-electric-cyan/70 text-[13px] font-semibold tracking-[0.12em] text-electric-cyan shadow-[0_0_16px_rgba(0,243,255,0.35),inset_0_0_10px_rgba(0,243,255,0.15)] ring-1 ring-electric-cyan/25 ring-offset-[3px] ring-offset-obsidian-base transition-shadow hover:shadow-[0_0_24px_rgba(0,243,255,0.6),inset_0_0_10px_rgba(0,243,255,0.25)]"
        >
          AL
        </Link>

        <div className="flex items-center gap-10">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-1 py-1 font-mono-ui text-mono-ui transition-colors ${
                  active
                    ? "text-electric-cyan"
                    : "text-lavender-dust hover:text-electric-cyan"
                }`}
              >
                {item.label}
                {active && <BrushStroke />}
              </Link>
            );
          })}
        </div>

        <HudButton href="/contact" size="sm" className="justify-self-end">
          Connect
        </HudButton>
      </m.nav>

      {/* BottomNavBar — Mobile (CSS entrance, visible without waiting for JS) */}
      <nav className="nav-rise fixed bottom-8 left-1/2 z-50 flex w-max -translate-x-1/2 items-center gap-3 rounded-full border border-glass-edge bg-surface-container/90 px-6 py-3 shadow-[0_0_40px_rgba(120,70,200,0.25)] backdrop-blur-xl md:hidden">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              className={
                active
                  ? "flex flex-col items-center justify-center rounded-full bg-electric-cyan p-3 text-obsidian-base shadow-[0_0_15px_#00f3ff] transition-all"
                  : "flex flex-col items-center justify-center p-3 text-lavender-dust transition-all duration-300 hover:scale-110 hover:text-electric-cyan"
              }
            >
              <Icon size={20} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
