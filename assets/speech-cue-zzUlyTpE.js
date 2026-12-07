var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/components/ai-orb-face), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-ai-orb-face.tsx; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import { useEffect, useRef } from "react";
import { FLAT_LINE, speechTrace, syntheticSpeech } from "./speech";

const FPS = 30;
const SAMPLES = 512;

/** The bubble with a live waveform shown while the agent speaks. */
export function SpeechCue({ reducedMotion }: { reducedMotion: boolean }) {
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      path.current?.setAttribute("d", FLAT_LINE);
      return;
    }
    const samples = new Float32Array(SAMPLES);
    const start = performance.now();
    let frame = 0;
    let last = Number.NEGATIVE_INFINITY;
    const tick = (now: number) => {
      if (now - last >= 1000 / FPS) {
        last = now;
        syntheticSpeech(samples, (now - start) / 1000);
        path.current?.setAttribute("d", speechTrace(samples));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  return (
    <span className="sui-agent-orb-cue sui-agent-orb-cue-wave">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 52 26">
        <path
          d={FLAT_LINE}
          fill="none"
          ref={path}
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.65"
        />
      </svg>
    </span>
  );
}
`;export{e as default};