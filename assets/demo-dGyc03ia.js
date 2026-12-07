var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/context-menu.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; the menu portals into the scope element.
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
import { ContextMenu } from "../diorama-context-menu/diorama-context-menu";
import { Menu } from "../diorama-menu/diorama-menu";

export default function Demo() {
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  const [message, setMessage] = useState("Right-click, or focus and press Shift+F10");
  return (
    <div ref={setScope} className="diorama-scope w-full max-w-sm">
      <ContextMenu>
        <ContextMenu.Trigger tabIndex={0} className="w-full cursor-pointer rounded-md border border-edge-subtle bg-surface p-lg text-body-sm">
          <p>Brand guidelines</p>
          <p className="mt-sm text-caption text-ink-muted" role="status">
            {message}
          </p>
        </ContextMenu.Trigger>
        <ContextMenu.Content container={scope}>
          <Menu.Item onSelect={() => setMessage("Project duplicated")}>Duplicate</Menu.Item>
          <Menu.Item onSelect={() => setMessage("Project archived")}>Archive</Menu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    </div>
  );
}
`;export{e as default};