var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/orb.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Orb, { type OrbProps } from "./smooth-orb";

const PRESETS: Record<string, OrbProps> = {
  bloom: {
    aberration: 0.8,
    blobScale: 3,
    colors: ["#ff5aab", "#ffedf6"],
    inner: 0.38,
    rim: 1.3,
  },
  drop: {
    aberration: 0.2,
    blobScale: 2.4,
    colors: ["#a92f72", "#ffa1d0"],
    glow: 0.55,
    grain: 0.2,
    rim: 1.1,
    turbulence: 0.55,
    wobble: 0.8,
  },
  ember: {
    blobScale: 4.2,
    colors: ["#ed286e", "#ffc3d9"],
    flow: 0.85,
    inner: 0.7,
    rim: 0.6,
    shading: 0,
    specular: 0.1,
    turbulence: 0.6,
  },
  glass: {
    blobScale: 1.7,
    colors: ["#391129", "#d13987", "#ffa1d0", "#fff4fa"],
    contrast: 1.2,
    inner: 0.22,
    iridescence: 0.5,
    rim: 2,
    specular: 0.7,
  },
};

const PresetScene = ({ preset }: { preset: keyof typeof PRESETS }) => (
  <div className="flex items-center justify-center p-8">
    <Orb {...PRESETS[preset]} size={280} />
  </div>
);

const BloomDemo = () => <PresetScene preset="bloom" />;
const GlassDemo = () => <PresetScene preset="glass" />;
const EmberDemo = () => <PresetScene preset="ember" />;
const DropDemo = () => <PresetScene preset="drop" />;

export const demoScenes = {
  Bloom: BloomDemo,
  Drop: DropDemo,
  Ember: EmberDemo,
  Features: BloomDemo,
  Glass: GlassDemo,
};

function OrbDemo() {
  return <BloomDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <OrbDemo />
    </div>
  );
}
`;export{e as default};