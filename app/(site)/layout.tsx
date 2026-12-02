import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { ArcadeBackground } from "../components/arcade-background";
import { HomeLoader } from "../components/home-loader";
import ClickSpark from "../components/react-bits/click-spark";

/*
  (site) layout — the shared chrome of the single-page portfolio: animated
  backdrop (React Bits Gradient Waves on desktop), CRT scanlines, navbar,
  footer, click sparks and the first-load screen.

  Immersive full-screen routes (e.g. /invitacion) live in the (bare) group
  instead, so none of this renders in their server HTML.
*/

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ArcadeBackground />

      {/* Scanline overlay */}
      <div className="fixed inset-0 scanlines z-50 mix-blend-overlay opacity-40" />

      {/* React Bits ClickSpark: arcade sparks wherever you click */}
      <ClickSpark
        sparkColor={["#00f3ff", "#ffe600", "#ff2e63"]}
        sparkSize={12}
        sparkRadius={28}
        sparkCount={9}
        sparkWidth={3}
        duration={450}
        easing="ease-out"
        shape="line"
      >
        <Navbar />
        <div className="relative z-10 w-full max-w-full overflow-x-clip">
          {children}
        </div>
        <Footer />
      </ClickSpark>

      {/* First-load progress screen (covers everything until the page is ready) */}
      <HomeLoader />
    </>
  );
}
