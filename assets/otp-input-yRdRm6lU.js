var e=`"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";

type OtpInputProps = {
  length?: number;
  onComplete?: (code: string) => void;
  className?: string;
};

export function OtpInput({ length = 6, onComplete, className = "" }: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const update = (next: string[]) => {
    setDigits(next);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  const setAt = (i: number, value: string) => {
    const chars = value.replace(/\\D/g, "").split("");
    if (chars.length === 0) return;
    const next = [...digits];
    chars.forEach((c, k) => {
      if (i + k < length) next[i + k] = c;
    });
    update(next);
    refs.current[Math.min(i + chars.length, length - 1)]?.focus();
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...digits];
      if (next[i]) next[i] = "";
      else if (i > 0) {
        next[i - 1] = "";
        refs.current[i - 1]?.focus();
      }
      update(next);
    } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
  };

  return (
    <div className={\`flex gap-2 \${className}\`} role="group" aria-label="One-time code">
      {digits.map((d, i) => (
        <motion.input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={length}
          aria-label={\`Digit \${i + 1}\`}
          onChange={(e) => setAt(i, e.target.value)}
          onKeyDown={(e) => onKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          animate={d ? { scale: [1, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.2 }}
          className="size-10 rounded-lg border border-border bg-background text-center font-mono text-lg text-foreground caret-transparent outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
        />
      ))}
    </div>
  );
}
`;export{e as default};