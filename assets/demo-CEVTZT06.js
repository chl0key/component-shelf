var e=`"use client";
// From Spell UI (https://github.com/xxtomm/spell-ui/blob/main/docs/marquee/demo.tsx), MIT. Copyright (c) 2025 Spell UI.
// Adapted for Chloe's component shelf: the site's brand logo images (next/image) are swapped for generic lucide icons with labels.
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

import { Marquee } from "./spell-marquee";
import { Atom, Boxes, Cloud, Feather, Flame, Gem, Hexagon, Layers, Leaf, Rocket, Sparkles, Zap } from "lucide-react";

const logos = [
  { Icon: Atom, label: "Atomic" },
  { Icon: Boxes, label: "Boxwell" },
  { Icon: Cloud, label: "Cumulo" },
  { Icon: Feather, label: "Quill" },
  { Icon: Flame, label: "Ember" },
  { Icon: Gem, label: "Facet" },
  { Icon: Hexagon, label: "Hexa" },
  { Icon: Layers, label: "Stack" },
  { Icon: Leaf, label: "Fern" },
  { Icon: Rocket, label: "Launch" },
  { Icon: Sparkles, label: "Glint" },
  { Icon: Zap, label: "Volt" },
];

export default function Demo() {
  return (
    <Marquee className="flex py-4" duration={40}>
      {logos.map(({ Icon, label }) => (
        <div
          key={label}
          className="mx-8 flex h-24 items-center gap-2 opacity-70 pointer-events-none select-none"
        >
          <Icon className="size-8" aria-hidden />
          <span className="text-lg font-semibold tracking-tight">{label}</span>
        </div>
      ))}
    </Marquee>
  );
}
`;export{e as default};