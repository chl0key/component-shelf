var e=`"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type StackNotification = {
  id: string;
  title: string;
  body?: string;
};

type NotificationStackProps = {
  items: StackNotification[];
  onDismiss?: (id: string) => void;
  className?: string;
};

/** Newest item first. Collapsed into a stack until hovered or focused. */
export function NotificationStack({ items, onDismiss, className = "" }: NotificationStackProps) {
  const [open, setOpen] = useState(false);
  const visible = items.slice(0, 4);

  return (
    <div
      className={\`relative w-full max-w-xs \${className}\`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      style={{ height: open ? visible.length * 68 : 68 + Math.min(visible.length - 1, 2) * 10 }}
    >
      <AnimatePresence initial={false}>
        {visible.map((n, i) => (
          <motion.div
            key={n.id}
            layout
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{
              opacity: open || i < 3 ? 1 - (open ? 0 : i * 0.25) : 0,
              y: open ? i * 68 : i * 10,
              scale: open ? 1 : 1 - i * 0.05,
            }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            style={{ zIndex: visible.length - i }}
            className="absolute inset-x-0 top-0 flex h-[60px] items-start gap-3 rounded-xl border border-border bg-background px-3 py-2.5 text-sm shadow-sm"
          >
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-foreground">{n.title}</p>
              {n.body && <p className="truncate text-xs text-muted-foreground">{n.body}</p>}
            </div>
            {onDismiss && (
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => onDismiss(n.id)}
                className="text-muted-foreground hover:text-foreground"
              >
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
`;export{e as default};