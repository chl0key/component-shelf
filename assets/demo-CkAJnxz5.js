var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/src/examples/image/ImageGalleryExample.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: upstream example used as the demo; imports point at shelf folders.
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

import { useState } from "react";
import ImageGallery from "./ik-image-gallery";
import { imageGridImages } from "./example-images";

export default function ImageGalleryExample() {
  const [count, setCount] = useState(4);
  return <div>
    <div className="flex min-h-8 items-center gap-1" role="group" aria-label="Number of images">
      {[1, 2, 3, 4].map((value) => <button key={value} type="button" aria-pressed={count === value} onClick={() => setCount(value)} className={\`grid size-8 place-items-center rounded-md text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 \${count === value ? "bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100" : "text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"}\`}>{value}</button>)}
    </div>
    <div className="mt-4 flex min-h-[280px] items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
      <ImageGallery images={imageGridImages.slice(0, count)} className="!max-w-[250px]" loading="eager" />
    </div>
  </div>;
}
`;export{e as default};