var e=`"use client";
// From Spell UI (https://github.com/xxtomm/spell-ui/blob/main/docs/text-marquee/demo.tsx), MIT. Copyright (c) 2025 Spell UI.
// Adapted for Chloe's component shelf: upstream demo, default-exported, import points at this folder.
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

import { TextMarquee } from "./spell-text-marquee";

export default function Demo() {
  return (
    <TextMarquee
      height={250}
      speed={1}
      prefix={
        <span className="text-3xl text-muted-foreground/75 font-medium">
          spell.sh/
        </span>
      }
    >
      <p className="text-3xl font-medium">emily</p>
      <p className="text-3xl font-medium">dennis</p>
      <p className="text-3xl font-medium">max</p>
      <p className="text-3xl font-medium">michele</p>
      <p className="text-3xl font-medium">adgv</p>
      <p className="text-3xl font-medium">tomm</p>
      <p className="text-3xl font-medium">hugh</p>
      <p className="text-3xl font-medium">alex</p>
    </TextMarquee>
  );
}
`;export{e as default};