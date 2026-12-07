var e=`"use client";

import { useEffect, useState } from "react";
import { MorphIcon } from "./morphicons";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  Menu,
  Moon,
  Pause,
  Play,
  Plus,
  Sun,
  Volume2,
  VolumeX,
  X,
  Minus,
} from "./icons";

const PAIRS = [
  { label: "Menu", a: Menu, b: X },
  { label: "Copy", a: Copy, b: Check },
  { label: "Play", a: Play, b: Pause },
  { label: "Arrow", a: ArrowRight, b: ArrowDown },
  { label: "Theme", a: Sun, b: Moon },
  { label: "Sound", a: Volume2, b: VolumeX },
  { label: "Show", a: Eye, b: EyeOff },
  { label: "Expand", a: Plus, b: Minus },
];

export default function Demo() {
  const [on, setOn] = useState<boolean[]>(() => PAIRS.map(() => false));
  const [auto, setAuto] = useState(true);

  // Gently flip one icon at a time until the viewer takes over.
  useEffect(() => {
    if (!auto) return;
    let i = 0;
    const id = setInterval(() => {
      const k = i++ % PAIRS.length;
      setOn((prev) => prev.map((v, j) => (j === k ? !v : v)));
    }, 700);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="grid grid-cols-4 gap-2">
      {PAIRS.map((p, i) => (
        <button
          key={p.label}
          type="button"
          aria-pressed={on[i]}
          aria-label={p.label}
          onClick={() => {
            setAuto(false);
            setOn((prev) => prev.map((v, j) => (j === i ? !v : v)));
          }}
          className="grid size-14 place-items-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <MorphIcon icon={on[i] ? p.b : p.a} size={24} strokeWidth={1.75} spring="snappy" />
        </button>
      ))}
    </div>
  );
}
`;export{e as default};