var e=`"use client";
// From Spell UI (https://github.com/xxtomm/spell-ui/blob/main/docs/fallback-avatar/demo.tsx), MIT. Copyright (c) 2025 Spell UI.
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

import FallbackAvatar from "./spell-fallback-avatar";

const names = ["xxtomm", "max", "hugh", "diana", "solo"];

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      {names.map((name) => (
        <div key={name} className="flex flex-col items-center gap-1">
          <FallbackAvatar className="border" name={name} size={32} />
          <span className="text-[11px] text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  );
}
`;export{e as default};