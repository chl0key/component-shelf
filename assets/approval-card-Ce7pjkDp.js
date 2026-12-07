var e=`"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type ApprovalCardProps = {
  title: string;
  description?: string;
  /** Lines shown in the details box, e.g. the command or the files touched. */
  details?: string[];
  approveLabel?: string;
  denyLabel?: string;
  onDecide?: (approved: boolean) => void;
  className?: string;
};

export function ApprovalCard({
  title,
  description,
  details,
  approveLabel = "Allow",
  denyLabel = "Deny",
  onDecide,
  className = "",
}: ApprovalCardProps) {
  const [decision, setDecision] = useState<null | boolean>(null);

  const decide = (approved: boolean) => {
    setDecision(approved);
    onDecide?.(approved);
  };

  return (
    <motion.div
      layout
      className={\`w-full max-w-sm rounded-xl border border-border bg-background p-4 text-sm shadow-sm \${className}\`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
            <path d="M8 1.5l6.5 12h-13L8 1.5zm0 4a.75.75 0 00-.75.75v3a.75.75 0 001.5 0v-3A.75.75 0 008 5.5zm0 6.25a.875.875 0 100-1.75.875.875 0 000 1.75z" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground">{title}</p>
          {description && <p className="mt-0.5 text-muted-foreground">{description}</p>}
          {details && details.length > 0 && (
            <pre className="mt-3 overflow-x-auto rounded-md bg-muted px-3 py-2 font-mono text-xs text-foreground">
              {details.join("\\n")}
            </pre>
          )}
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {decision === null ? (
          <motion.div
            key="actions"
            exit={{ opacity: 0, y: -4 }}
            className="mt-4 flex justify-end gap-2"
          >
            <button
              type="button"
              onClick={() => decide(false)}
              className="rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-muted"
            >
              {denyLabel}
            </button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => decide(true)}
              className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground"
            >
              {approveLabel}
            </motion.button>
          </motion.div>
        ) : (
          <motion.p
            key="result"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className={\`mt-4 text-right text-xs font-medium \${decision ? "text-emerald-700" : "text-muted-foreground"}\`}
          >
            {decision ? "Allowed" : "Denied"}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
`;export{e as default};