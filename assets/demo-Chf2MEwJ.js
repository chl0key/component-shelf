var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/blur-up-image-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials, inline SVG scene instead of the site photo.

import { useCallback, useEffect, useRef, useState } from "react";
import { BlurUpImage } from "./blur-up-image";

const SCENE = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb7c9"/><stop offset="1" stop-color="#e9dcc4"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cfd9"/><stop offset="1" stop-color="#7f9fb0"/></linearGradient></defs><rect width="1280" height="800" fill="url(#s)"/><circle cx="930" cy="230" r="70" fill="#f6ecd6"/><path d="M0 470 L180 300 L330 420 L520 230 L700 410 L860 300 L1050 440 L1280 280 V800 H0Z" fill="#7d8a86"/><path d="M0 560 L220 430 L420 520 L640 400 L860 520 L1080 430 L1280 520 V800 H0Z" fill="#5f7065"/><path d="M0 650 C300 560 520 640 760 590 C980 545 1150 600 1280 580 V800 H0Z" fill="#46594a"/><path d="M560 800 C600 720 700 690 640 640 C600 610 720 600 760 590 C700 620 760 650 720 690 C680 730 760 770 740 800Z" fill="url(#r)"/></svg>\`;

const PHOTO = \`data:image/svg+xml;charset=utf-8,\${encodeURIComponent(SCENE)}\`;
const TINY = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 15"><rect width="24" height="15" fill="#c4c8c4"/><path d="M0 9 L4 6 L10 4 L16 6 L24 5 V15 H0Z" fill="#7d8a86"/><path d="M0 12 C6 10 14 11 24 11 V15 H0Z" fill="#46594a"/></svg>\`;


const LQIP = \`data:image/svg+xml;charset=utf-8,\${encodeURIComponent(TINY)}\`;

const BROKEN = "data:image/png;base64,Zm9v";

const CAP =
  "border border-border bg-background shadow-xs transition-transform active:translate-y-px rounded-[6px] px-2.5 py-1.5 text-[12.5px] text-foreground/80 hover:text-foreground";

export default function Demo() {
  const [src, setSrc] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef(false);

  const load = useCallback((next: string) => {
    if (pending.current) return;
    pending.current = true;
    setSrc(undefined);
    const bust = next.startsWith("/") ? \`\${next}?t=\${Date.now()}\` : next;
    timer.current = setTimeout(() => {
      pending.current = false;
      setSrc(bust);
    }, 700);
  }, []);

  useEffect(() => {
    load(PHOTO);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [load]);

  return (
    <div className="mx-auto w-full max-w-[340px]">
      <BlurUpImage
        src={src}
        alt="Illustrated river valley under a pale sky"
        width={320}
        height={200}
        placeholder={LQIP}
        color="#8e977f"
      />
      <div className="mt-3 flex justify-center gap-2">
        <button type="button" onClick={() => load(PHOTO)} className={CAP}>
          Load
        </button>
        <button type="button" onClick={() => load(BROKEN)} className={CAP}>
          Dead URL
        </button>
      </div>
    </div>
  );
}
`;export{e as default};