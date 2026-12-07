var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/lightbox-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials, inline SVG scene instead of the site photo.

import { useRef, useState } from "react";
import { Lightbox } from "./lightbox";

const SCENE = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb7c9"/><stop offset="1" stop-color="#e9dcc4"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cfd9"/><stop offset="1" stop-color="#7f9fb0"/></linearGradient></defs><rect width="1280" height="800" fill="url(#s)"/><circle cx="930" cy="230" r="70" fill="#f6ecd6"/><path d="M0 470 L180 300 L330 420 L520 230 L700 410 L860 300 L1050 440 L1280 280 V800 H0Z" fill="#7d8a86"/><path d="M0 560 L220 430 L420 520 L640 400 L860 520 L1080 430 L1280 520 V800 H0Z" fill="#5f7065"/><path d="M0 650 C300 560 520 640 760 590 C980 545 1150 600 1280 580 V800 H0Z" fill="#46594a"/><path d="M560 800 C600 720 700 690 640 640 C600 610 720 600 760 590 C700 620 760 650 720 690 C680 730 760 770 740 800Z" fill="url(#r)"/></svg>\`;

const PHOTO = \`data:image/svg+xml;charset=utf-8,\${encodeURIComponent(SCENE)}\`;

export default function Demo() {
  const [open, setOpen] = useState(false);
  const originRef = useRef<HTMLElement | null>(null);

  return (
    <div className="grid w-full place-items-center">
      <figure className="w-full max-w-[300px]">
        <button
          type="button"
          aria-label="Open River valley"
          onClick={(e) => {
            originRef.current = e.currentTarget;
            setOpen(true);
          }}
          className="group block w-full cursor-zoom-in overflow-hidden rounded-[9px] outline-none focus-visible:shadow-[0_0_0_1.5px_var(--primary)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTO}
            alt="Illustrated river winding through a mountain valley"
            width={1280}
            height={800}
            draggable={false}
            className="block w-full transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        </button>
        <figcaption className="mt-1.5 flex items-baseline justify-between">
          <span className="text-[11.5px] text-muted-foreground">
            River valley
          </span>
          <span className="font-mono text-[9.5px] tabular-nums text-muted-foreground">
            1280 × 800
          </span>
        </figcaption>
      </figure>

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        originRef={originRef}
        src={PHOTO}
        alt="Illustrated river winding through a mountain valley"
        caption="River valley"
        width={1280}
        height={800}
      />
    </div>
  );
}
`;export{e as default};