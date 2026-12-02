import { Reveal } from "../reveal";
import { SectionHeader } from "../section-header";
import { ContactForm } from "../contact-form";

/*
  Contact: "continue?" screen. The status card is static; the interactive
  form is the ContactForm client component (it posts to /api/contact).
*/

const SOCIALS = [
  { label: "GITHUB", href: "https://github.com/axx1dev" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/axel-palacios-66a8aa118/" },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-[40px] md:py-[100px]"
    >
      <Reveal>
        <SectionHeader
          stage="Final stage · Continue?"
          title="CONTACT"
          accent="_ME"
          intro="Secure channel ready for transmission. Initiate handshake below to transmit messages to me."
        />
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="halftone pixel-frame [--frame:var(--color-muted-violet)] bg-surface-container-low/90 p-6">
            <div className="mb-6 flex items-center gap-4">
              <div className="h-3 w-3 animate-pulse rounded-full bg-terminal-green shadow-[0_0_10px_#39ff14]" />
              <span className="font-label-caps text-label-caps text-on-surface">
                System status: online
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {SOCIALS.map((item) => (
                <a
                  key={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={item.href}
                  className="group/link flex items-center gap-3 text-lavender-dust transition-colors hover:text-arcade-yellow"
                >
                  <span className="font-label-caps text-label-caps text-muted-violet group-hover/link:text-arcade-yellow">
                    ▶
                  </span>
                  <span className="border-b-2 border-transparent pb-0.5 font-label-caps text-label-caps transition-all group-hover/link:border-arcade-yellow">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
