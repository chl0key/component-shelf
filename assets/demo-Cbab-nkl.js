var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/tooltip.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; griddy's Bookmark glyph swapped for lucide-react's; the tooltip portals into the scope element.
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
import { Bookmark } from "lucide-react";
import { Tooltip } from "../diorama-tooltip/diorama-tooltip";
import { Button } from "../diorama-button/diorama-button";

export default function Demo() {
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setScope} className="diorama-scope">
      <Tooltip.Provider>
        <Tooltip>
          <Tooltip.Trigger render={<Button variant="outline" icon={<Bookmark />} isIconOnly aria-label="Save to collection" />} />
          <Tooltip.Content container={scope}>Save to collection</Tooltip.Content>
        </Tooltip>
      </Tooltip.Provider>
    </div>
  );
}
`;export{e as default};