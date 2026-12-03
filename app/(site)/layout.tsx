import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { PageTransitionWrapper } from "../components/page-transition-wrapper";
import { MotionProvider } from "../components/motion-provider";
import { HomeLoader } from "../components/home-loader";
import MicroSlats from "../components/micro-slats";

/*
  (site) layout — the shared portfolio chrome: ambient glows, scanlines,
  navbar, animated page transitions and footer. Wraps the main journey
  (home, hobbies, work-cv, contact).

  MotionProvider wraps everything that animates so framer-motion loads its
  features lazily (LazyMotion + m.*) and simplifies animations on mobile.

  Immersive full-screen routes (e.g. /invitacion) live in the (bare) group
  instead, so this chrome never renders in their server HTML — no flash of
  footer/navbar on reload.
*/

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      {/* Monochrome Micro Slats WebGL background shared across the journey */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <MicroSlats
          color="#8c8c94"
          glintColor="#ffffff"
          backgroundColor="#050506"
          interactive
        />
        {/* Dark veil so text stays readable over the slats */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-base/50 via-obsidian-base/25 to-obsidian-base/60" />
      </div>

      {/* Scanline overlay */}
      <div className="fixed inset-0 scanlines z-50 mix-blend-overlay opacity-40" />

      <Navbar />

      <PageTransitionWrapper>{children}</PageTransitionWrapper>

      <Footer />

      {/* First-load progress screen, home only. Rendered here (outside the
          page transition's z-10 stacking context) so it covers the navbar. */}
      <HomeLoader />
    </MotionProvider>
  );
}
