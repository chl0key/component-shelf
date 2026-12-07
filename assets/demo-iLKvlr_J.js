var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/app/demo/spring-button/page.tsx), MIT. Copyright (c) 2026 Armond Schneider.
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

import { SpringButton } from "./ik-spring-button";

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row">
        <div className="flex flex-col items-center gap-3">
          <SpringButton pressSpring={false}>Hover only</SpringButton>
          <span className="text-xs text-neutral-500">CSS hover transition</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <SpringButton>Press spring</SpringButton>
          <span className="text-xs text-neutral-500">Spring press feedback</span>
        </div>
      </div>
  );
}
`;export{e as default};