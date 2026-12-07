var e=`"use client";
// From Spell UI (https://github.com/xxtomm/spell-ui/blob/main/docs/randomized-text/demo.tsx), MIT. Copyright (c) 2025 Spell UI.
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

import { RandomizedText } from "./spell-randomized-text";

export default function Demo() {
  return (
    <div className="flex justify-center items-center min-h-[200px]">
      <div className="flex flex-col items-start gap-4 max-w-2xl px-4">
        <RandomizedText
          split="chars"
          className="text-2xl md:text-3xl font-semibold tracking-tighter"
        >
          Introducing Spell UI
        </RandomizedText>
        <RandomizedText className="text-base font-[550] tracking-tight text-muted-foreground">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi
          architecto soluta modi facilis fugit possimus commodi! Ipsam delectus
          unde repellendus.
        </RandomizedText>
      </div>
    </div>
  );
}
`;export{e as default};