var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/motion-loader.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import MotionLoader, {
  type MotionLoaderVariant,
} from "./smooth-motion-loader";

const LOADER_SIZE = 44;

const LoaderScene = ({ variant }: { variant: MotionLoaderVariant }) => (
  <div className="flex items-center justify-center p-8">
    <MotionLoader
      label={\`Loading \${variant}\`}
      size={LOADER_SIZE}
      variant={variant}
    />
  </div>
);

const OrbitDemo = () => <LoaderScene variant="orbit" />;
const NewtonCradleDemo = () => <LoaderScene variant="newton-cradle" />;
const PendulumDemo = () => <LoaderScene variant="pendulum" />;
const HourglassDemo = () => <LoaderScene variant="hourglass" />;
const MorphRingDemo = () => <LoaderScene variant="morph-ring" />;
const SquareSnakeDemo = () => <LoaderScene variant="square-snake" />;
const CometDemo = () => <LoaderScene variant="comet" />;
const RadarDemo = () => <LoaderScene variant="radar" />;
const CubeFlipDemo = () => <LoaderScene variant="cube-flip" />;
const WaveBarsDemo = () => <LoaderScene variant="wave-bars" />;
const BreathingGlowDemo = () => <LoaderScene variant="breathing-glow" />;
const DotRingDemo = () => <LoaderScene variant="dot-ring" />;

export const demoScenes = {
  "Breathing Glow": BreathingGlowDemo,
  Comet: CometDemo,
  "Cube Flip": CubeFlipDemo,
  "Dot Ring": DotRingDemo,
  Features: OrbitDemo,
  Hourglass: HourglassDemo,
  "Morph Ring": MorphRingDemo,
  "Newton Cradle": NewtonCradleDemo,
  Orbit: OrbitDemo,
  Pendulum: PendulumDemo,
  Radar: RadarDemo,
  "Square Snake": SquareSnakeDemo,
  "Wave Bars": WaveBarsDemo,
};

function MotionLoaderDemo() {
  return <OrbitDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <MotionLoaderDemo />
    </div>
  );
}
`;export{e as default};