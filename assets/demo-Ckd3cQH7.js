var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/fade.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies.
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
import { Fade } from "../diorama-fade/diorama-fade";

export default function Demo() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  return (
    <div className="diorama-scope w-full max-w-sm">
      <div className="relative w-full overflow-hidden rounded-md bg-surface">
        <div ref={setContainer} tabIndex={0} role="region" aria-label="Scrollable project notes" className="h-36 overflow-y-auto p-lg">
          <div className="flex flex-col gap-lg">
            <p>Start with the content.</p>
            <p>Give each element room to breathe.</p>
            <p>Use contrast to show what matters.</p>
            <p>Keep related things together.</p>
            <p>Let the layout follow the work.</p>
          </div>
        </div>
        <Fade side="top" ground="surface" scrollContainer={container} />
        <Fade side="bottom" ground="surface" scrollContainer={container} />
      </div>
    </div>
  );
}
`;export{e as default};