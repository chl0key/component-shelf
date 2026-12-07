var e=`"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type StreamingTextProps = {
  text: string;
  /** Milliseconds between words. */
  speed?: number;
  onDone?: () => void;
  className?: string;
};

export function StreamingText({
  text,
  speed = 45,
  onDone,
  className = "",
}: StreamingTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(/(\\s+)/);
  const [count, setCount] = useState(reduce ? words.length : 0);

  useEffect(() => {
    setCount(reduce ? words.length : 0);
  }, [text, reduce, words.length]);

  useEffect(() => {
    if (count >= words.length) {
      onDone?.();
      return;
    }
    const id = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(id);
  }, [count, words.length, speed, onDone]);

  const done = count >= words.length;

  return (
    <p className={\`leading-relaxed text-foreground \${className}\`}>
      {words.slice(0, count).map((word, i) => (
        <motion.span
          key={i}
          initial={reduce ? false : { opacity: 0, filter: "blur(3px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.25 }}
        >
          {word}
        </motion.span>
      ))}
      {!done && (
        <motion.span
          aria-hidden
          className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-foreground"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
      )}
    </p>
  );
}
`;export{e as default};