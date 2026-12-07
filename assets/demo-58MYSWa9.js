var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/emboss-surface.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import EmbossSurface, {
  type EmbossSurfaceVariant,
} from "./smooth-emboss-surface";
import { Fingerprint } from "lucide-react";

const EmbossScene = ({
  variant,
  label,
}: {
  variant: EmbossSurfaceVariant;
  label: string;
}) => (
  <div className="flex items-center justify-center p-8">
    <EmbossSurface
      className="rounded-2xl border border-foreground/10 px-10 py-8 text-center"
      depth={2}
      lightAngle={135}
      softness={variant === "plaster" ? 0.8 : 0.5}
      variant={variant}
    >
      <p className="font-semibold text-2xl tracking-tight">{label}</p>
    </EmbossSurface>
  </div>
);

const EmbossDemo = () => <EmbossScene label="Emboss" variant="emboss" />;
const DebossDemo = () => <EmbossScene label="Deboss" variant="deboss" />;
const PlasterDemo = () => <EmbossScene label="Plaster" variant="plaster" />;
const MetalStampDemo = () => (
  <EmbossScene label="Metal stamp" variant="metal-stamp" />
);

const InteractiveDemo = () => (
  <div className="flex items-center justify-center p-8">
    <EmbossSurface
      as="h2"
      className="rounded-2xl border border-foreground/10 px-10 py-8 text-center font-bold text-3xl tracking-tight"
      depth={3}
      interactive
      variant="emboss"
    >
      Move your pointer
    </EmbossSurface>
  </div>
);

const IconDemo = () => (
  <div className="flex items-center justify-center p-8">
    <EmbossSurface
      className="flex items-center justify-center gap-3 rounded-2xl border border-foreground/10 px-10 py-8"
      depth={2}
      lightAngle={45}
      softness={0.35}
      variant="metal-stamp"
    >
      <Fingerprint aria-hidden="true" className="size-8" />
      <span className="font-semibold text-lg">Struck in metal</span>
    </EmbossSurface>
  </div>
);

export const demoScenes = {
  Deboss: DebossDemo,
  Emboss: EmbossDemo,
  Features: EmbossDemo,
  Icon: IconDemo,
  Interactive: InteractiveDemo,
  "Metal Stamp": MetalStampDemo,
  Plaster: PlasterDemo,
};

function EmbossSurfaceDemo() {
  return <EmbossDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <EmbossSurfaceDemo />
    </div>
  );
}
`;export{e as default};