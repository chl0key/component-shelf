var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/count-badge.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import CountBadge from "./smooth-count-badge";
import SmoothButton from "../smooth-button/smooth-button";
import { Bell } from "lucide-react";
import { useState } from "react";

function CountBadgeDemo() {
  const [count, setCount] = useState(5);

  return (
    <div className="flex flex-col items-center gap-6">
      <CountBadge count={count} variant="count">
        <button className="rounded-xl bg-muted p-4" type="button">
          <Bell className="h-8 w-8" />
        </button>
      </CountBadge>

      <div className="flex gap-2">
        <SmoothButton
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          size="icon"
          variant="outline"
        >
          −
        </SmoothButton>
        <SmoothButton
          onClick={() => setCount((c) => c + 1)}
          size="icon"
          variant="outline"
        >
          +
        </SmoothButton>
      </div>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <CountBadgeDemo />
    </div>
  );
}
`;export{e as default};