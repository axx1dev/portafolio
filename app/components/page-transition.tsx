"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import type { ReactNode } from "react";

/*
  Wraps page content and animates the transition between routes.
  Keyed on pathname so AnimatePresence runs enter/exit on navigation.
*/
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex w-full max-w-full flex-1 flex-col overflow-x-clip"
      >
        {children}
      </m.div>
    </AnimatePresence>
  );
}
