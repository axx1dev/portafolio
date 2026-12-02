"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  MdTerminal,
  MdWorkspaces,
  MdFitnessCenter,
  MdMessage,
} from "react-icons/md";

/*
  Navigation for the single-page portfolio. Every item is an in-page anchor
  (#home, #projects, #work, #contact) and the active one follows the scroll
  position. Plain <a> + CSS `scroll-behavior: smooth` do the scrolling.

  Performance notes:
  - No animation library: entrances are CSS keyframes (`.nav-drop` on
    desktop, `.nav-rise` on the mobile bottom bar), painted from first frame.
  - The mobile bottom bar keeps its 4 react-icons/md SVG icons.
*/

type NavItem = {
  id: string;
  label: string;
  icon: IconType;
};

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: MdTerminal },
  { id: "projects", label: "Projects", icon: MdWorkspaces },
  { id: "work", label: "Work/CV", icon: MdFitnessCenter },
  { id: "contact", label: "Contact", icon: MdMessage },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const LOGO_URL = "/logo.png";

/** Id of the section currently crossing the middle of the viewport. */
function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    elements.forEach((el) => observer.observe(el));

    // The last section can be shorter than the viewport and never reach the
    // middle band, so pin it as active when the page is scrolled to the end.
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) setActive(ids[ids.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);

  return active;
}

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <>
      {/* TopAppBar — Desktop */}
      <nav
        aria-label="Primary"
        className="nav-drop hidden md:flex bg-obsidian-base/80 backdrop-blur-md fixed top-0 inset-x-0 border-b-2 border-glass-edge shadow-[0_0_20px_rgba(0,243,255,0.1)] justify-between items-center px-margin-desktop py-4 z-50"
      >
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <span className="relative block h-10 w-10">
            <Image
              src={LOGO_URL}
              alt="SYSTEM_ARCHITECT operator logo"
              width={40}
              height={40}
              className="object-contain"
            />
          </span>
          <span className="font-label-caps text-label-caps text-arcade-yellow">
            1P
          </span>
        </a>

        <div className="flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`font-label-caps text-label-caps px-2 py-2 transition-colors ${
                  isActive
                    ? "text-electric-cyan"
                    : "text-lavender-dust hover:text-arcade-yellow"
                }`}
              >
                <span
                  aria-hidden
                  className={`mr-2 text-arcade-yellow ${
                    isActive ? "blink" : "invisible"
                  }`}
                >
                  ▶
                </span>
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="font-label-caps text-label-caps text-obsidian-base bg-arcade-yellow px-5 py-3 pixel-frame [--frame:#000] hover:-translate-y-0.5 transition-transform"
        >
          Insert coin
        </a>
      </nav>

      {/* BottomNavBar — Mobile */}
      <nav
        aria-label="Primary"
        className="nav-rise md:hidden bg-surface-container/90 backdrop-blur-xl fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full px-6 py-3 w-max border-2 border-glass-edge shadow-[0_0_40px_rgba(178,152,220,0.15)] z-50 flex items-center gap-3"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              aria-label={item.label}
              className={
                isActive
                  ? "flex flex-col items-center justify-center bg-electric-cyan text-obsidian-base rounded-full p-3 shadow-[0_0_15px_#00f3ff] transition-all"
                  : "flex flex-col items-center justify-center text-lavender-dust p-3 hover:text-electric-cyan transition-all hover:scale-110 duration-300"
              }
            >
              <Icon size={20} />
            </a>
          );
        })}
      </nav>
    </>
  );
}
