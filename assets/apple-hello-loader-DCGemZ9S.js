var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/loaders/apple-hello-loader.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const DEFAULT_GREETINGS = [
  "hello",
  "bonjour",
  "hola",
  "ciao",
  "olá",
  "namaste",
] as const;

export type AppleHelloLoaderProps = Readonly<{
  greetings?: readonly string[];
  intervalMs?: number;
  fadeMs?: number;
  fill?: boolean;
  className?: string;
}>;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function AppleHelloLoader({
  greetings = DEFAULT_GREETINGS,
  intervalMs = 2600,
  fadeMs = 400,
  fill = false,
  className,
}: AppleHelloLoaderProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const items = greetings.length > 0 ? greetings : DEFAULT_GREETINGS;

  useEffect(() => {
    if (reducedMotion || items.length <= 1) return;

    const interval = globalThis.setInterval(() => {
      setVisible(false);
      globalThis.setTimeout(() => {
        setIndex((current) => (current + 1) % items.length);
        setVisible(true);
      }, fadeMs);
    }, intervalMs);

    return () => globalThis.clearInterval(interval);
  }, [fadeMs, intervalMs, items.length, reducedMotion]);

  return (
    <div
      data-slot="apple-hello-loader"
      className={cn(
        "flex items-center justify-center bg-black",
        fill ? "absolute inset-0" : "min-h-24 min-w-40 rounded-2xl px-6 py-8",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-label={items[index]}
    >
      <p
        className={cn(
          "px-4 text-center font-sans text-lg font-extralight tracking-tight text-white capitalize transition-all duration-500 motion-reduce:transition-none",
          visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {items[index]}
      </p>
    </div>
  );
}
`;export{e as default};