var e=`"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type ThinkingShimmerProps = {
  label?: string;
  /** Show a running seconds counter next to the label. */
  showTimer?: boolean;
  className?: string;
};

export function ThinkingShimmer({
  label = "Thinking",
  showTimer = true,
  className = "",
}: ThinkingShimmerProps) {
  const reduce = useReducedMotion();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!showTimer) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [showTimer]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={\`inline-flex items-center gap-2 text-sm \${className}\`}
    >
      <motion.span
        className="bg-clip-text font-medium text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(90deg, var(--color-muted-foreground) 0%, var(--color-muted-foreground) 40%, var(--color-foreground) 50%, var(--color-muted-foreground) 60%, var(--color-muted-foreground) 100%)",
          backgroundSize: "250% 100%",
        }}
        animate={reduce ? undefined : { backgroundPosition: ["100% 0%", "0% 0%"] }}
        transition={{ duration: 1.8, ease: "linear", repeat: Infinity }}
      >
        {label}
      </motion.span>
      {showTimer && (
        <span className="text-muted-foreground tabular-nums">{seconds}s</span>
      )}
    </div>
  );
}
`;export{e as default};