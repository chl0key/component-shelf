var e=`"use client";
// From Spell UI (https://github.com/xxtomm/spell-ui/blob/main/docs/logos-carousel/demo.tsx), MIT. Copyright (c) 2025 Spell UI.
// Adapted for Chloe's component shelf: the site's brand logo images (next/image) are swapped for generic lucide icons.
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

import { LogosCarousel } from "./spell-logos-carousel";
import { Atom, Boxes, Cloud, Feather, Flame, Gem, Hexagon, Layers, Leaf, Rocket, Sparkles, Zap } from "lucide-react";

const logos = [
  { Icon: Atom, alt: "Atomic" },
  { Icon: Boxes, alt: "Boxwell" },
  { Icon: Cloud, alt: "Cumulo" },
  { Icon: Feather, alt: "Quill" },
  { Icon: Flame, alt: "Ember" },
  { Icon: Gem, alt: "Facet" },
  { Icon: Hexagon, alt: "Hexa" },
  { Icon: Layers, alt: "Stack" },
  { Icon: Leaf, alt: "Fern" },
  { Icon: Rocket, alt: "Launch" },
  { Icon: Sparkles, alt: "Glint" },
  { Icon: Zap, alt: "Volt" },
];

export default function Demo() {
  return (
    <LogosCarousel count={4} className="gap-6 sm:gap-10">
      {logos.map(({ Icon, alt }) => (
        <Icon
          key={alt}
          aria-label={alt}
          className="h-24 w-24 p-5 opacity-70 pointer-events-none select-none"
        />
      ))}
    </LogosCarousel>
  );
}
`;export{e as default};