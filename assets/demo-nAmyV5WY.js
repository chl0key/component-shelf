var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/text-reveal-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { useState } from "react";
import { TextReveal } from "./text-reveal";

const COPY =
  "Nobody is given a week to write these, so they ship at eighty percent and stay there for the life of the product.";

export default function Demo() {
  const [take, setTake] = useState(0);

  return (
    <div className="mx-auto w-full max-w-[420px]">
      <TextReveal
        key={take}
        text={COPY}
        startOnView={false}
        className="block text-[13.5px] leading-relaxed text-foreground/80"
      />

      <button
        type="button"
        onClick={() => setTake((t) => t + 1)}
        className="border border-border bg-background shadow-xs transition-transform active:translate-y-px mt-4 h-8 rounded-[6px] px-3 text-[12.5px] font-medium text-foreground"
      >
        Reveal
      </button>
    </div>
  );
}
`;export{e as default};