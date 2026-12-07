var e=`"use client";

import type { ComponentProps } from "react";
import { motion } from "motion/react";

type SpringButtonProps = ComponentProps<typeof motion.button> & {
  variant?: "solid" | "outline";
};

export function SpringButton({ variant = "solid", className = "", children, ...props }: SpringButtonProps) {
  const look =
    variant === "solid"
      ? "bg-primary text-primary-foreground"
      : "border border-border bg-background text-foreground";
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 600, damping: 18 }}
      className={\`rounded-full px-5 py-2.5 text-sm font-medium select-none \${look} \${className}\`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
`;export{e as default};