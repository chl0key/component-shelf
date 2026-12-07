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

import { useReducedMotion } from "motion/react";
import type { AIState } from "../smooth-ai-core/smooth-ai-core";
import { Face } from "./face";
import LegacyOrbFace, {
  type AIOrbFaceProps as LegacyOrbFaceProps,
} from "./legacy";
import type { Pose } from "./types";

export { DEFAULT_SIZE, MAX_SIZE, MIN_SIZE, POSES } from "./data";
export { EXPRESSIONS, type Expression, type ExpressionName } from "./legacy";
export type { EyeShape, Outcome, Pose } from "./types";
export { useTurn as useOrbFaceTurn } from "./use-turn";

const STATE_POSE: Record<AIState, Pose> = {
  done: "done",
  error: "blocked",
  idle: "idle",
  listening: "listening",
  streaming: "speaking",
  thinking: "thinking",
};

export interface AIOrbFaceProps extends LegacyOrbFaceProps {
  /** Agent pose from the portfolio. Overrides the coarse AI state. */
  pose?: Pose;
}

export default function AIOrbFace({
  pose,
  state = "idle",
  ...props
}: AIOrbFaceProps) {
  const reduce = Boolean(useReducedMotion());

  // Keep older custom geometry, reactive audio, and palette options working.
  if (
    pose === undefined &&
    (props.expression || props.amplitude !== undefined || props.colors)
  ) {
    return <LegacyOrbFace {...props} state={state} />;
  }

  return (
    <Face
      ariaLabel={props["aria-label"]}
      className={props.className}
      gaze={props.gaze}
      pose={pose ?? STATE_POSE[state]}
      reducedMotion={reduce}
      size={props.size ?? 168}
    />
  );
}
`;export{e as default};