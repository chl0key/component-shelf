var e=`"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
};

export function CopyButton({ value, label = "Copy", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className={\`inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted \${className}\`}
    >
      <span className="relative grid size-3.5 place-items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          {copied ? (
            <motion.svg
              key="check"
              viewBox="0 0 16 16"
              className="absolute size-3.5 text-emerald-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              initial={{ scale: 0.3, opacity: 0, filter: "blur(2px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              exit={{ scale: 0.3, opacity: 0, filter: "blur(2px)" }}
            >
              <motion.path
                d="M3.5 8.5l3 3 6-7"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25 }}
              />
            </motion.svg>
          ) : (
            <motion.svg
              key="copy"
              viewBox="0 0 16 16"
              className="absolute size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              initial={{ scale: 0.3, opacity: 0, filter: "blur(2px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              exit={{ scale: 0.3, opacity: 0, filter: "blur(2px)" }}
            >
              <rect x="5" y="5" width="8.5" height="8.5" rx="1.5" />
              <path d="M11 5V3.5A1.5 1.5 0 009.5 2h-6A1.5 1.5 0 002 3.5v6A1.5 1.5 0 003.5 11H5" />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>
      {copied ? "Copied" : label}
    </button>
  );
}
`;export{e as default};