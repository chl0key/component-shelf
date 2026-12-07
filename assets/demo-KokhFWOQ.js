var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/nav-rail.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; griddy's Home, Folder and Settings glyphs swapped for lucide-react's; links point at the Diorama site.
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

import { Folder, Home, Settings } from "lucide-react";
import { NavRail } from "../diorama-nav-rail/diorama-nav-rail";

export default function Demo() {
  return (
    <div className="diorama-scope">
      <NavRail label="App navigation" className="rounded-md">
        <NavRail.Section label="Workspace">
          <NavRail.Item label="Overview" icon={<Home />} href="https://ui.bydiorama.com/components/nav-rail/" isCurrent />
          <NavRail.Item label="Projects" icon={<Folder />} href="https://ui.bydiorama.com/components/" />
          <NavRail.Item label="Settings" icon={<Settings />} href="https://ui.bydiorama.com/docs/" />
        </NavRail.Section>
      </NavRail>
    </div>
  );
}
`;export{e as default};