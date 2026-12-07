var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/file-tree.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { FileTreeItem } from "./smooth-file-tree";
import FileTree from "./smooth-file-tree";
import { useState } from "react";

const items: FileTreeItem[] = [
  {
    children: [
      {
        children: [
          { id: "button", name: "button.tsx", type: "file" },
          { id: "card", name: "card.tsx", type: "file" },
        ],
        id: "components",
        name: "components",
        type: "folder",
      },
      { id: "layout", name: "layout.tsx", type: "file" },
      { id: "page", name: "page.tsx", type: "file" },
    ],
    id: "app",
    name: "app",
    type: "folder",
  },
  {
    children: [
      { id: "utils", name: "utils.ts", type: "file" },
      { id: "hooks", name: "use-toggle.ts", type: "file" },
    ],
    id: "lib",
    name: "lib",
    type: "folder",
  },
  { badge: "new", id: "readme", name: "README.md", type: "file" },
  { id: "package", name: "package.json", type: "file" },
];

function FileTreeDemo() {
  const [selected, setSelected] = useState<string | undefined>("page");

  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-border bg-background p-3">
      <FileTree
        defaultExpanded={["app", "components"]}
        items={items}
        onSelectedChange={setSelected}
        selected={selected}
        showLines
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <FileTreeDemo />
    </div>
  );
}
`;export{e as default};