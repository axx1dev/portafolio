import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { PageTransitionWrapper } from "../components/page-transition-wrapper";
import { MotionProvider } from "../components/motion-provider";
import { HomeLoader } from "../components/home-loader";
import { SiteBackground } from "../components/site-background";

/*
  (site) layout — the shared portfolio chrome: Tokyo-dev backdrop, scanlines,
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
      <SiteBackground />

      {/* Scanline overlay */}
      <div className="fixed inset-0 scanlines z-50 mix-blend-overlay opacity-20" />

      <Navbar />

      {/* Column that is at least one screen tall: the page grows, the footer sits at the bottom */}
      <div className="flex min-h-svh flex-col">
        <PageTransitionWrapper>{children}</PageTransitionWrapper>
        <Footer />
      </div>

      {/* First-load progress screen, home only. Rendered here (outside the
          page transition's z-10 stacking context) so it covers the navbar. */}
      <HomeLoader />
    </MotionProvider>
  );
}
