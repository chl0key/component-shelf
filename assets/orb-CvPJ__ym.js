var e=`// From SmoothUI (https://smoothui.dev/docs/components/ai-orb-face), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { CSSProperties } from "react";
import type { Pose } from "./types";

/**
 * The orb body: blurred conic layers turning at a speed set by the pose, a
 * sheen and a rim. Its palette is its own illustration (SmoothUI pinks), so it looks the same in light and dark mode.
 */
export function Orb({ pose, size }: { pose: Pose; size: number | string }) {
  const motion = pose === "thinking" || pose === "speaking" ? pose : "idle";
  return (
    <span
      className="sui-agent-orb"
      data-motion={motion}
      style={
        {
          "--sui-agent-orb-size": typeof size === "number" ? \`\${size}px\` : size,
        } as CSSProperties
      }
    >
      {/* Clipped with clip-path: WebKit ignores overflow + border-radius on
          blurred, animated children, which leaked the layers as a square. */}
      <span className="sui-agent-orb-body" data-siri-orb-clip="">
        <span className="sui-agent-orb-layer sui-agent-orb-layer-1" />
        <span className="sui-agent-orb-layer sui-agent-orb-layer-2" />
        <span className="sui-agent-orb-layer sui-agent-orb-layer-3" />
        <span className="sui-agent-orb-sheen" />
      </span>
    </span>
  );
}
`;export{e as default};