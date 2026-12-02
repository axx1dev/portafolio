import { Hero } from "../components/sections/hero";
import { Projects } from "../components/sections/projects";
import { Work } from "../components/sections/work";
import { Contact } from "../components/sections/contact";
import { PROJECTS } from "../components/sections/projects-data";

/*
  Single-page portfolio. Everything lives on "/" and grows vertically:
  Hero -> Projects -> Work/CV -> Contact. The navbar links are in-page
  anchors (#home, #projects, #work, #contact).
  This is a Server Component: only the small interactive pieces (navbar,
  reveal, glitch text, contact form) ship JavaScript.
*/

export default function HomePage() {
  return (
    <main>
      <Hero projectCount={PROJECTS.length} />
      <Projects />
      <Work />
      <Contact />
    </main>
  );
}
