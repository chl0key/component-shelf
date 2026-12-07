var e=`"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type ToolCallStatus = "running" | "done" | "error";

type ToolCallChipProps = {
  name: string;
  status: ToolCallStatus;
  /** Shown when the chip is expanded, usually the call's arguments. */
  detail?: string;
  className?: string;
};

function StatusIcon({ status }: { status: ToolCallStatus }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.4, opacity: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="grid size-4 place-items-center"
      >
        {status === "running" && (
          <motion.span
            className="size-3 rounded-full border-2 border-muted-foreground/30 border-t-foreground"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, ease: "linear", repeat: Infinity }}
          />
        )}
        {status === "done" && (
          <svg viewBox="0 0 16 16" className="size-4 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {status === "error" && (
          <svg viewBox="0 0 16 16" className="size-4 text-red-600" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" strokeLinecap="round" />
          </svg>
        )}
      </motion.span>
    </AnimatePresence>
  );
}

export function ToolCallChip({ name, status, detail, className = "" }: ToolCallChipProps) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div layout className={\`inline-flex flex-col overflow-hidden rounded-lg border border-border bg-muted/50 text-sm \${className}\`}>
      <button
        type="button"
        onClick={() => detail && setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 px-2.5 py-1.5 text-left"
      >
        <StatusIcon status={status} />
        <span className="font-mono text-xs text-foreground">{name}</span>
        {detail && (
          <motion.svg
            viewBox="0 0 16 16"
            className="size-3 text-muted-foreground"
            animate={{ rotate: open ? 180 : 0 }}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && detail && (
          <motion.pre
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border px-2.5 py-2 font-mono text-[11px] whitespace-pre-wrap text-muted-foreground"
          >
            {detail}
          </motion.pre>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
`;export{e as default};