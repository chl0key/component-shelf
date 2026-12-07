var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/gallery-heading.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the four gallery rooms run as their original HTML in a sandboxed iframe (srcDoc) inside a small React host that mounts it only while on screen; ThreeUI's room transforms and focus isolation are baked into the stored documents (dark mode); the live font and size controls are dropped, each room keeps the face it was drawn with.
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
import { GALLERY_HEADING_ROOMS, type GalleryHeadingVariant } from "./gallery-heading-source";

export { GALLERY_HEADING_ROOMS, type GalleryHeadingVariant };
export type GalleryHeadingProps = { className?: string; variant?: GalleryHeadingVariant };

/* The study runs only while its box is on screen and the tab is visible;
   leaving either unmounts the iframe, which stops its animation loop. */
export function GalleryHeading({ variant = "rising-diagonal", className = "" }: GalleryHeadingProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const intersectsRef = useRef(true);
  const [mounted, setMounted] = useState(true);
  const [ready, setReady] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const room = GALLERY_HEADING_ROOMS[variant] ?? GALLERY_HEADING_ROOMS["rising-diagonal"];

  /* The ring speeds up while the pointer is over it. The frame says when the
     pointer arrives; a sandboxed frame is not guaranteed a pointerleave, so the
     host reports the leave, as ThreeUI's handshake does. */
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const leave = () => frameRef.current?.contentWindow?.postMessage({ threeuiRuntime: { hover: 0 } }, "*");
    host.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => { host.removeEventListener("pointerleave", leave); window.removeEventListener("blur", leave); };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const sync = () => setMounted(intersectsRef.current && document.visibilityState !== "hidden");
    const observer = new IntersectionObserver(([entry]) => { intersectsRef.current = entry.isIntersecting; sync(); }, { rootMargin: "80px" });
    observer.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  useEffect(() => { if (!mounted) setReady(false); }, [mounted]);

  return (
    <div ref={hostRef} className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#000000]", className)} data-state={!mounted ? "paused" : ready ? "ready" : "loading"}>
      {mounted ? (
        <iframe
          className={cn("absolute inset-0 block h-full w-full border-0 bg-[#000000] opacity-0 transition-opacity duration-[180ms] ease-out", ready && "opacity-100")}
          title={\`\${room.title} gallery heading\`}
          srcDoc={room.doc}
          sandbox="allow-scripts"
          loading="eager"
          onLoad={() => setReady(true)}
          ref={frameRef}
        />
      ) : null}
    </div>
  );
}
`;export{e as default};