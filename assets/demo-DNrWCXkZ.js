var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/app/demo/text-highlight/page.tsx), MIT. Copyright (c) 2026 Armond Schneider.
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

import TextHighlight from "./ik-text-highlight";

export default function Demo() {
  return (
    <div className="max-w-xl space-y-8 text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
        <p>
          The view across{" "}
          <TextHighlight
            imageSrc="https://images.pexels.com/photos/28212365/pexels-photo-28212365.jpeg"
            imageAlt="A Tanzanian savanna landscape"
          >
            Tanzania
          </TextHighlight>{" "}
          stays with you long after the trip.
        </p>
        <p>
          Watching elephants cross at{" "}
          <TextHighlight
            imageSrc="https://images.pexels.com/photos/28388503/pexels-photo-28388503.jpeg"
            imageAlt="An elephant in the savanna"
          >
            sunset
          </TextHighlight>{" "}
          made the whole landscape feel still.
        </p>
      </div>
  );
}
`;export{e as default};