var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/app/demo/imageexpand/page.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: upstream demo page contents used as the demo; imports point at shelf folders.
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

import MultipleImageExpand from "./ik-image-expand";
const images = [
  { src: "https://images.unsplash.com/photo-1669655247997-7aaadce37d6e?q=80&w=1466&auto=format&fit=crop", alt: "Coastal landscape" },
  { src: "https://images.unsplash.com/photo-1619480918758-76b08c26a32d?q=80&w=1475&auto=format&fit=crop", alt: "Mountain landscape" },
  { src: "https://images.unsplash.com/photo-1762997455163-98123f974331?q=80&w=1476&auto=format&fit=crop", alt: "Ocean view" },
  { src: "https://images.unsplash.com/photo-1746003625451-fb19865e19b0?q=80&w=1470&auto=format&fit=crop", alt: "Lake landscape" },
];

export default function Demo() {
  return (
    <MultipleImageExpand images={images} />
  );
}
`;export{e as default};