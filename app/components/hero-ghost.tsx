/*
  The translucent layer behind the headline in the mockup: a faint rounded
  panel, a ghosted dark skyline and big, low-contrast code lines.

  Server Component, pure markup: no images, no JS. Hidden on phones, where it
  would only add noise behind the text.
*/

const DIM = "text-[#8f86c8]/[0.16]";
const TEAL = "text-[#3ee0d0]/[0.17]";
const RED = "text-[#ff6b6b]/[0.2]";

export function HeroGhost() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-[22%] top-[36%] hidden h-[62%] w-[52%] select-none overflow-hidden rounded-2xl md:block"
    >
      {/* Faint rounded panel */}
      <div className="absolute inset-0 rounded-2xl border border-white/[0.05] bg-white/[0.015]" />

      {/* Ghost skyline */}
      <svg
        viewBox="0 0 600 420"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <g fill="#7b6aa8" opacity="0.14">
          <rect x="70" y="250" width="60" height="170" />
          <rect x="140" y="190" width="46" height="230" />
          <rect x="250" y="40" width="64" height="380" />
          <rect x="320" y="120" width="40" height="300" />
          <rect x="372" y="20" width="58" height="400" />
          <rect x="438" y="150" width="50" height="270" />
          <rect x="496" y="230" width="70" height="190" />
        </g>
        <g fill="#7b6aa8" opacity="0.07">
          <rect x="30" y="300" width="40" height="120" />
          <rect x="196" y="140" width="48" height="280" />
          <rect x="490" y="90" width="34" height="330" />
        </g>
      </svg>

      {/* Ghost code */}
      <pre className="absolute left-[3%] top-[3%] font-mono text-[clamp(13px,1.3vw,20px)] leading-[1.95]">
        <span className={TEAL}>mkdir</span> <span className={RED}>test,</span>{" "}
        <span className={TEAL}>npt /uit</span>
        {"\n"}
        <span className={DIM}>&gt; npm run</span> <span className={RED}>iit</span>
        {"\n\n"}
        <span className={DIM}>
          {"  "}const <span className={TEAL}>code</span> = &quot;ruler cuams/n.ueascripts: #f&apos;
        </span>
        {"\n\n"}
        <span className={DIM}>{"  "}npm run =</span> <span className={RED}>des()</span>
        {"\n\n"}
        <span className={RED}>push</span> <span className={TEAL}>git commit</span>{" "}
        <span className={DIM}>&gt; git commit -n</span> <span className={RED}>get nn</span>{" "}
        <span className={DIM}>git&quot;</span>
        {"\n"}
        <span className={DIM}>{"      "}mails -&gt; npm</span>
        {"\n\n"}
        <span className={TEAL}>git commit</span>
        <span className={DIM}>(&quot;git &apos;&quot;, car $ .log&quot;)</span>
        {"\n"}
        <span className="inline-block h-[1.5em] w-[0.7em] border border-white/[0.14] align-middle" />
      </pre>
    </div>
  );
}
