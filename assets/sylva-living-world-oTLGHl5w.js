var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the scene renders natively on the npm three package instead of an iframe carrying a vendored three r149 build; the hero background and floor light are inline styles; pauses off screen and disposes on unmount.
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
import { createSylvaLivingWorld } from "./sylvaLivingWorldRenderer";

export type SylvaLivingWorldSceneProps = { className?: string };

type SceneRuntime = { resize: () => void; setActive: (on: boolean) => void; dispose: () => void };

/* The authored script looks up its canvas and stage inside this host and adds
   "is-ready" to it once the first frame is drawn, which fades the canvas in. */
export function SylvaLivingWorldScene({ className = "" }: SylvaLivingWorldSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let runtime: SceneRuntime;
    try {
      runtime = createSylvaLivingWorld(host) as SceneRuntime;
    } catch (error) {
      console.error(error);
      return undefined;
    }
    let onScreen = true;
    const sync = () => runtime.setActive(onScreen && !document.hidden);
    const resizeObserver = new ResizeObserver(() => runtime.resize());
    const intersectionObserver = new IntersectionObserver(([entry]) => { onScreen = entry?.isIntersecting ?? true; sync(); });
    resizeObserver.observe(host);
    intersectionObserver.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      runtime.dispose();
      host.classList.remove("is-ready", "intro-done");
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Sylva Living Green with ferns, flowers, pollen, and a butterfly"
      className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden", className)}
      style={{
        background:
          "radial-gradient(64% 52% at 27% 84%, rgba(232,238,222,.085) 0%, rgba(232,238,222,0) 72%), radial-gradient(70% 60% at 92% 8%, rgba(24,28,20,.10) 0%, rgba(24,28,20,0) 68%), #4a4d44",
      }}
    >
      <div data-sylva-floor="" className="pointer-events-none absolute inset-0 z-0" />
      <canvas
        data-sylva-scene=""
        className="pointer-events-none absolute inset-0 z-[3] block h-full w-full opacity-0 transition-opacity duration-[450ms] ease-out motion-reduce:transition-none [.is-ready>&]:opacity-100"
      />
      <div data-sylva-stage="" aria-hidden="true" />
    </div>
  );
}
`;export{e as default};