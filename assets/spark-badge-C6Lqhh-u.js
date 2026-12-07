var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/spark-badge/SparkBadge.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: loads the badge document via srcDoc from a bundled string instead of a /spark-badge.html public file; Tailwind classes replace the ThreeUI stylesheet.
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

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import sparkBadgeSource from "./spark-badge-source";
export type SparkBadgeVariant = "badge";
export type SparkBadgeProps = { className?: string; variant?: SparkBadgeVariant };
export function SparkBadge({ className = "" }: SparkBadgeProps) {
  const hostRef = useRef<HTMLDivElement>(null); const intersectsRef = useRef(true); const [mounted, setMounted] = useState(true); const [ready, setReady] = useState(false);
  useEffect(() => { const host = hostRef.current; if (!host) return; const sync = () => setMounted(intersectsRef.current && document.visibilityState !== "hidden"); const observer = new IntersectionObserver(([entry]) => { intersectsRef.current = entry.isIntersecting; sync(); }, { rootMargin: "80px" }); observer.observe(host); document.addEventListener("visibilitychange", sync); return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); }; }, []);
  useEffect(() => { if (!mounted) setReady(false); }, [mounted]);
  return <div ref={hostRef} className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-black", className)} data-state={!mounted ? "paused" : ready ? "ready" : "loading"} data-variant="badge">{mounted ? <iframe className={cn("absolute inset-0 block h-full w-full border-0 bg-black opacity-0 transition-opacity duration-[180ms] ease-out", ready && "opacity-100")} title="Animated credential badge in rain" srcDoc={sparkBadgeSource} sandbox="allow-scripts" loading="eager" onLoad={() => setReady(true)} /> : null}</div>;
}
`;export{e as default};