var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/holographic-foil.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import type { HolographicFoilPattern } from "./smooth-holographic-foil";
import HolographicFoil from "./smooth-holographic-foil";
import SmoothButton from "../smooth-button/smooth-button";
import { sceneById } from "../smooth-lib/smoothui-data/scenes";
import { useState } from "react";

const LEVELS = [
  { label: "Subtle", value: 0.2 },
  { label: "Standard", value: 0.6 },
  { label: "Full holo", value: 1 },
];

const PATTERNS: HolographicFoilPattern[] = ["prism", "aurora", "gold", "oil"];

/**
 * A printed card with foil laid over it, and nothing else.
 *
 * This used to assemble a fake collectible in the DOM — name plate, HP, a move
 * list, a rarity strip — around a stock photo. All of that competed with the
 * effect the page is about. A real card face carries itself, so the demo is the
 * artwork at full bleed with the foil on top, and the controls change only the
 * finish.
 */
const CARD = sceneById("nymara");

const HolographicFoilDemo = () => {
  const [intensity, setIntensity] = useState(0.6);
  const [pattern, setPattern] = useState<HolographicFoilPattern>("prism");

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <HolographicFoil
        className="w-60 shadow-[0_26px_50px_-18px_oklch(0_0_0/0.55)]"
        foilOver
        glare={0.55}
        intensity={intensity}
        pattern={pattern}
        sheenSpeed={0.9}
        tilt
      >
        <img
          alt={CARD?.alt ?? ""}
          className="block h-auto w-full select-none object-contain"
          draggable={false}
          height={1200}
          src={\`\${CARD?.src}?tr=w-640,f-auto\`}
          width={896}
        />
      </HolographicFoil>

      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-1">
          {LEVELS.map((level) => {
            const isActive = level.value === intensity;
            return (
              <SmoothButton
                aria-pressed={isActive}
                color={isActive ? "accent" : undefined}
                key={level.label}
                onClick={() => setIntensity(level.value)}
                size="xs"
                variant={isActive ? "solid" : "ghost"}
              >
                {level.label}
              </SmoothButton>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          {PATTERNS.map((name) => {
            const isActive = name === pattern;
            return (
              <SmoothButton
                aria-pressed={isActive}
                color={isActive ? "accent" : undefined}
                key={name}
                onClick={() => setPattern(name)}
                size="xs"
                variant={isActive ? "solid" : "ghost"}
              >
                {name}
              </SmoothButton>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <HolographicFoilDemo />
    </div>
  );
}
`;export{e as default};