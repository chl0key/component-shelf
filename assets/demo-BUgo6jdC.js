var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/app/_components/image/ViewPage.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: demo built from the upstream view page usage (first three example images).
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

import ImageGridRearrange from "./ik-image-grid-rearrange";

const images = [
  { src: "https://images.unsplash.com/photo-1767303052911-598405c8cec8?q=80&w=1200&auto=format&fit=crop", alt: "Landscape photograph" },
  { src: "https://images.unsplash.com/photo-1681747971529-32b0cb0b6b25?q=80&w=1200&auto=format&fit=crop", alt: "Coastal photograph" },
  { src: "https://images.unsplash.com/photo-1774675662972-46f53ccf01b9?q=80&w=1200&auto=format&fit=crop", alt: "Architectural photograph" },
  { src: "https://images.unsplash.com/photo-1631970284028-9c2cbc33ad30?q=80&w=1200&auto=format&fit=crop", alt: "Nature photograph" },
];

export default function Demo() {
  return <ImageGridRearrange images={images.slice(0, 3)} />;
}
`;export{e as default};