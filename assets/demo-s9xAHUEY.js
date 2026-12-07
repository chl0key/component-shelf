var e=`"use client";
// Demo adapted from Liquid Gooey's PlusMenu playground demo
// (https://github.com/Jakubantalik/Libraries.dev/tree/main/sites/gooey/playground/demos/PlusMenu.tsx), MIT. Copyright (c) 2026 Jakub Antalik.
// Adapted for Chloe's component shelf: control panels dropped, demo CSS rewritten as Tailwind classes with theme tokens.

import { useState } from "react";
import { Liquid } from "./liquid-gooey";

const SATELLITES = [
  {
    label: "New file",
    x: -54,
    y: -34,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 1.5H4A1.5 1.5 0 0 0 2.5 3v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V6z" />
        <path d="M9 1.5V6h4.5" />
      </svg>
    ),
  },
  {
    label: "Add image",
    x: 0,
    y: -64,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1.5" y="1.5" width="13" height="13" rx="2" />
        <circle cx="5.5" cy="5.5" r="1.25" />
        <path d="M14.5 10.5L11 7l-7.5 7.5" />
      </svg>
    ),
  },
  {
    label: "New folder",
    x: 54,
    y: -34,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 12.5A1.5 1.5 0 0 1 13 14H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h3L7.5 4H13a1.5 1.5 0 0 1 1.5 1.5z" />
      </svg>
    ),
  },
];

const BOUNCY = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const SNAPPY = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function Demo() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((o) => !o);

  return (
    <div className="flex flex-col items-center gap-1">
      <Liquid
        blur={6}
        contrast={18}
        fill="var(--primary)"
        shadow="0 2px 6px rgba(0,0,0,.12)"
        className="relative h-[140px] w-[200px]"
      >
        {SATELLITES.map((s, i) => (
          <Liquid.Item
            key={s.label}
            className="absolute top-[80px] left-[80px]"
            x={open ? s.x : 0}
            y={open ? s.y : 0}
            transition={open ? { duration: 550, ease: BOUNCY } : { duration: 250, ease: SNAPPY }}
            delay={open ? i * 40 : 0}
          >
            <button
              type="button"
              aria-label={s.label}
              tabIndex={open ? 0 : -1}
              onClick={toggle}
              className={\`grid size-10 cursor-pointer place-items-center rounded-full text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring \${
                open ? "pointer-events-auto hover:bg-white/15" : "pointer-events-none"
              }\`}
            >
              <span
                className={\`grid place-items-center transition-[opacity,filter] \${
                  open ? "opacity-100 blur-none duration-180" : "opacity-0 blur-[2px] duration-120"
                }\`}
                style={{ transitionDelay: open ? \`\${120 + i * 40}ms\` : "0ms" }}
              >
                {s.icon}
              </span>
            </button>
          </Liquid.Item>
        ))}
        <Liquid.Item className="absolute top-[80px] left-[80px]">
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={toggle}
            className="grid size-10 cursor-pointer place-items-center rounded-full text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className={\`grid place-items-center transition-transform duration-250 ease-in-out \${open ? "rotate-45" : ""}\`}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <path d="M10 4V16M4 10H16" />
              </svg>
            </span>
          </button>
        </Liquid.Item>
      </Liquid>
      <p className="text-xs text-muted-foreground">Tap the plus</p>
    </div>
  );
}
`;export{e as default};