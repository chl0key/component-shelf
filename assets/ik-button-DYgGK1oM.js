var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/src/components/button/Button.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: framer-motion imports now use motion/react; relative imports point at this folder.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { LoaderCircle } from "lucide-react";
import { forwardRef, type ReactNode } from "react";
import styles from "./styles.module.css";

export type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children?: ReactNode;
  size?: "sm" | "md" | "icon";
  /** Keeps the label's space and keyboard focus while blocking activation. */
  loading?: boolean;
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({
  children, size = "md", loading = false, disabled = false, type = "button",
  className = "", onClick, tabIndex = 0, whileTap, transition,
  "aria-disabled": ariaDisabled, "aria-busy": ariaBusy, ...props
}, ref) {
  const reducedMotion = useReducedMotion();
  const blocked = disabled || loading || ariaDisabled === true || ariaDisabled === "true";

  return (
    <motion.button
      {...props}
      ref={ref}
      type={type}
      tabIndex={tabIndex}
      disabled={disabled}
      aria-disabled={blocked || ariaDisabled}
      aria-busy={loading || ariaBusy}
      data-slot="button"
      data-loading={loading ? "" : undefined}
      onClick={(event) => {
        if (blocked) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      }}
      whileTap={!blocked && !reducedMotion ? (whileTap ?? { scale: 0.98 }) : undefined}
      transition={transition ?? { type: "spring", stiffness: 500, damping: 32 }}
      className={\`\${styles.button} \${styles[size]} \${className}\`}
    >
      <span className={\`\${styles.label} \${loading ? styles.hiddenLabel : ""}\`}>{children}</span>
      {loading && <span aria-hidden="true" className={styles.indicator}><LoaderCircle size={14} strokeWidth={1.75} className={styles.spinner} />{size !== "icon" && <span>Loading</span>}</span>}
    </motion.button>
  );
});

export default Button;
`;export{e as default};