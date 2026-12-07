var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/performance-gauges.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: one dial at a time, chosen with a variant prop like ThreeUI's isolated Performance Gauges; the dial markup and stylesheet are the original (scoped under .pg-root), Iconify icons became inline Lucide outlines, the page heading and Tailwind CDN are dropped, and the self-test sweep only runs while the dial is on screen.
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

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { GAUGE_MARKUP, type PerformanceGaugesVariant } from "./gaugeMarkup";
import { createGaugeController } from "./gaugeController";
import "./performance-gauges.css";

export type { PerformanceGaugesVariant };
export type PerformanceGaugesProps = { variant?: PerformanceGaugesVariant; className?: string };

const LABELS: Record<PerformanceGaugesVariant, string> = {
  tachometer: "Tachometer dial with an oil temperature sub-dial",
  speedometer: "Speedometer dial with a digital readout and odometer",
  boost: "Turbo boost dial reading in bar",
  power: "Electric power dial with a battery charge bar",
};

export function PerformanceGauges({ variant = "tachometer", className = "" }: PerformanceGaugesProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const markup = GAUGE_MARKUP[variant] ?? GAUGE_MARKUP.tachometer;

  useEffect(() => {
    const host = hostRef.current, card = cardRef.current;
    if (!host || !card) return undefined;
    const controller = createGaugeController(card, variant);
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) controller.start();
      else controller.stop();
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      sync();
    }, { threshold: 0.1 });
    intersection.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => {
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
      controller.dispose();
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      className={cn("pg-root relative isolate flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden bg-black font-sans text-white", className)}
      style={{ containerType: "size" }}
    >
      <div
        key={variant}
        ref={cardRef}
        role="img"
        aria-label={LABELS[variant]}
        data-gauge={variant}
        className="gauge-card group relative aspect-square"
        style={{ width: "min(calc(100cqw - 16px), calc(100cqh - 16px), 340px)" }}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </div>
  );
}
`;export{e as default};