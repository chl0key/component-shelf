var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/bookshelf/BookshelfScene.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: Tailwind classes instead of the shared community.css rules, cn() for className; the renderer now also pauses while the shelf is scrolled off screen.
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

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { createBookshelfRenderer } from "./bookshelfRenderer";

export type BookshelfSceneProps = { className?: string };

type CodexRenderer = {
  ready: Promise<void>;
  resize: () => void;
  setOffscreen: (offscreen: boolean) => void;
  dispose: () => void;
};

/* The renderer reads its hidden source controls by id from inside this host,
   so they stay in the DOM but are never shown. */
export function BookshelfScene({ className = "" }: BookshelfSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    let disposed = false;
    let renderer: CodexRenderer;
    try {
      renderer = createBookshelfRenderer(host, canvas, {
        onReady: () => { if (!disposed) setState("ready"); },
        onError: (message: string) => {
          if (!disposed) { setErrorMessage(message); setState("unavailable"); }
        },
      }) as CodexRenderer;
      void renderer.ready.catch((error: unknown) => {
        if (!disposed) {
          setErrorMessage(error instanceof Error ? error.message : "Unknown renderer error");
          setState("unavailable");
        }
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unknown renderer error");
      setState("unavailable");
      return undefined;
    }
    const resizeObserver = new ResizeObserver(() => renderer.resize());
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => renderer.setOffscreen(!(entry?.isIntersecting ?? true)));
    intersectionObserver.observe(host);
    return () => {
      disposed = true;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} className={cn("relative isolate block h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#171a24] outline-none [container-type:inline-size]", className)} data-state={state} tabIndex={0}>
      <canvas
        ref={canvasRef}
        className={cn("absolute inset-0 block h-full w-full touch-none opacity-0", state === "ready" && "opacity-100")}
        aria-label="Interactive bookshelf collection"
      />
      <div className="hidden" aria-hidden="true">
        <div id="loading" hidden />
        <p id="fallback-status" />
        <section id="browse-ui" />
        <aside id="detail-panel">
          <div className="detail-controls"><p className="microcopy" /></div>
        </aside>
        <div id="markers" />
        <button id="previous" type="button" />
        <button id="next" type="button" />
        <button id="inspect" type="button" />
        <button id="close-detail" type="button" />
        <button id="reset-view" type="button" />
        <button id="toggle-book" type="button" />
        <button id="previous-page" type="button" />
        <button id="next-page" type="button" />
        <span id="selection-title" />
        <span id="selection-note" />
        <span id="counter" />
        <span id="palette-label" />
        <span id="page-label" />
        <span id="page-counter" />
        <span id="detail-eyebrow" />
        <span id="detail-title" />
        <span id="detail-deck" />
        <span id="detail-binding" />
        <span id="detail-format" />
        <span id="detail-theme" />
        <span id="detail-motif" />
        <span id="live-region" />
        <span id="pointer-label"><span id="pointer-label-index" /><span id="pointer-label-title" /></span>
      </div>
      {state === "unavailable" ? (
        <p className="absolute inset-0 m-0 grid place-items-center p-6 text-center text-sm text-[#f4eee6]" role="status">
          WebGL is unavailable: {errorMessage || "unsupported context"}.
        </p>
      ) : null}
    </div>
  );
}
`;export{e as default};