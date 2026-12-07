var e=`"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";

type HoldToDeleteProps = {
  label?: string;
  doneLabel?: string;
  /** How long the press has to last, in milliseconds. */
  holdMs?: number;
  onConfirm?: () => void;
  className?: string;
};

export function HoldToDelete({
  label = "Hold to delete",
  doneLabel = "Deleted",
  holdMs = 1200,
  onConfirm,
  className = "",
}: HoldToDeleteProps) {
  const progress = useMotionValue(0);
  const clip = useTransform(progress, (p) => \`inset(0 \${100 - p * 100}% 0 0)\`);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const [done, setDone] = useState(false);

  const start = () => {
    if (done) return;
    controls.current?.stop();
    controls.current = animate(progress, 1, {
      duration: (holdMs / 1000) * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        setDone(true);
        onConfirm?.();
      },
    });
  };

  const cancel = () => {
    if (done) return;
    controls.current?.stop();
    controls.current = animate(progress, 0, { duration: 0.3, ease: "easeOut" });
  };

  const content = (text: string) => (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {text}
    </span>
  );

  return (
    <motion.button
      type="button"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && start()}
      onKeyUp={cancel}
      whileTap={done ? undefined : { scale: 0.97 }}
      aria-label={done ? doneLabel : label}
      className={\`relative overflow-hidden rounded-full bg-red-100 px-5 py-2.5 text-sm font-medium text-red-700 select-none \${className}\`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={done ? "done" : "idle"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          {content(done ? doneLabel : label)}
        </motion.span>
      </AnimatePresence>
      <motion.span
        aria-hidden
        style={{ clipPath: clip }}
        className="absolute inset-0 flex items-center justify-center bg-red-600 text-white"
      >
        {content(done ? doneLabel : label)}
      </motion.span>
    </motion.button>
  );
}
`;export{e as default};