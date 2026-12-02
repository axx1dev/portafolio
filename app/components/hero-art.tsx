import Image from "next/image";

/*
  Hero illustration: the real artwork from the approved mockup, cut into two
  JPEGs that line up without a seam (`/public/hero/tokyo-top.jpg` and
  `tokyo-bottom.jpg`). The mockup was a flattened screenshot, so the cut
  leaves out the headline text that was baked into it; the title, katakana
  and buttons are real text elsewhere on the page.

  next/image resizes and serves AVIF/WebP, so phones download a small file.
  Edges are feathered with a CSS mask (`.art-mask-*`) so the art melts into
  the page background instead of showing a rectangle.

  Geometry (all from the original cut): the full frame is 1010x1055 px.
    top piece:    880x540, offset x = 130 px (12.87%), y = 0
    bottom piece: 1010x515, offset x = 0, y = 540 px (51.18%)
*/

const TOP = { w: 880, h: 540 };
const BOTTOM = { w: 1010, h: 515 };

export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Illustration of a neon Tokyo street at night with kanji signs and two code terminals"
      className={`relative aspect-[1010/1055] w-full ${className}`}
    >
      <div className="art-mask-top absolute left-[12.87%] top-0 h-[51.18%] w-[87.13%]">
        <Image
          src="/hero/tokyo-top.jpg"
          alt=""
          width={TOP.w}
          height={TOP.h}
          sizes="(max-width: 768px) 90vw, 38vw"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="art-mask-bottom absolute left-0 top-[51.18%] h-[48.82%] w-full">
        <Image
          src="/hero/tokyo-bottom.jpg"
          alt=""
          width={BOTTOM.w}
          height={BOTTOM.h}
          sizes="(max-width: 768px) 90vw, 38vw"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
