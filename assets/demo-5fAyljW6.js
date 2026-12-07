var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/dither-image.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import DitherImage, {
  type DitherAlgorithm,
} from "./smooth-dither-image";
import { sceneById } from "../smooth-lib/smoothui-data/scenes";

interface Sample {
  algorithm: DitherAlgorithm;
  caption: string;
  levels: number;
  pixelSize: number;
  seed: string;
}

/** One photograph across every algorithm, so the algorithm is the variable. */
const SAMPLE_SCENE = sceneById("luca-moretti");

const SAMPLES: Sample[] = [
  {
    algorithm: "bayer",
    caption: "Bayer 8×8 · 2 levels",
    levels: 2,
    pixelSize: 3,
    seed: "dither-bayer",
  },
  {
    algorithm: "atkinson",
    caption: "Atkinson · 2 levels",
    levels: 2,
    pixelSize: 3,
    seed: "dither-atkinson",
  },
  {
    algorithm: "floyd-steinberg",
    caption: "Floyd–Steinberg · 4 levels",
    levels: 4,
    pixelSize: 2,
    seed: "dither-floyd",
  },
  {
    algorithm: "threshold",
    caption: "Threshold · 2 levels",
    levels: 2,
    pixelSize: 4,
    seed: "dither-threshold",
  },
];

const SAMPLE_WIDTH = 320;
const SAMPLE_HEIGHT = 220;
const DUOTONE_PALETTE = ["#0b1026", "#3b2f8f", "#f2557a", "#ffd9a0"];

const DitherImageDemo = () => (
  <div className="mx-auto w-full max-w-5xl px-4 py-8">
    <div className="flex flex-wrap justify-center gap-6">
      {SAMPLES.map((sample) => (
        <figure className="flex flex-col gap-2" key={sample.seed}>
          <DitherImage
            algorithm={sample.algorithm}
            alt={SAMPLE_SCENE?.alt ?? ""}
            className="border border-foreground/20"
            height={SAMPLE_HEIGHT}
            levels={sample.levels}
            pixelSize={sample.pixelSize}
            src={\`\${SAMPLE_SCENE?.src}?tr=w-640,h-440,f-auto\`}
            width={SAMPLE_WIDTH}
          />
          <figcaption className="text-muted-foreground text-xs">
            {sample.caption}
          </figcaption>
        </figure>
      ))}
    </div>

    <div className="mt-10 flex flex-wrap justify-center gap-6">
      <figure className="flex flex-col gap-2">
        <DitherImage
          algorithm="floyd-steinberg"
          alt="Amber and violet blurred color fields, on a four-stop palette"
          className="border border-foreground/20"
          height={SAMPLE_HEIGHT}
          levels={4}
          palette={DUOTONE_PALETTE}
          pixelSize={3}
          src="https://ik.imagekit.io/16u211libb/smoothui/scenes/amber-violet.webp?tr=w-640,h-440,f-auto"
          width={SAMPLE_WIDTH}
        />
      </figure>

      <figure className="flex flex-col gap-2">
        <DitherImage
          algorithm="bayer"
          alt="Cobalt and pink blurred color fields"
          className="border border-foreground/20"
          height={SAMPLE_HEIGHT}
          levels={3}
          pixelSize={3}
          progressive
          src="https://ik.imagekit.io/16u211libb/smoothui/scenes/cobalt-pink.webp?tr=w-640,h-440,f-auto"
          width={SAMPLE_WIDTH}
        />
      </figure>
    </div>
  </div>
);

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DitherImageDemo />
    </div>
  );
}
`;export{e as default};