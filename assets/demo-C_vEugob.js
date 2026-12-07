var e=`"use client";

// From Origin UI (https://coss.com/origin/checkbox), MIT. Copyright (c) 2025 coss.com and Origin UI.
// Adapted for Chloe's component shelf: imports point at files in this folder.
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
import { Fragment, useId } from "react";
import { Checkbox } from "../origin-checkbox/origin-checkbox";
import { CheckboxTree } from "./origin-checkbox-tree";
import { Label } from "../origin-label/origin-label";

interface TreeNode {
  id: string;
  label: string;
  defaultChecked?: boolean;
  children?: TreeNode[];
}

const initialTree: TreeNode = {
  children: [
    { defaultChecked: true, id: "2", label: "Mountains" },
    {
      children: [
        { id: "4", label: "Niagara Falls" },
        { defaultChecked: true, id: "5", label: "Angel Falls" },
      ],
      id: "3",
      label: "Waterfalls",
    },
    { id: "6", label: "Grand Canyon" },
  ],
  id: "1",
  label: "Natural Wonders",
};

export default function Component() {
  const id = useId();
  return (
    <div className="space-y-3">
      <CheckboxTree
        renderNode={({ node, isChecked, onCheckedChange, children }) => (
          <Fragment key={\`\${id}-\${node.id}\`}>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={isChecked}
                id={\`\${id}-\${node.id}\`}
                onCheckedChange={onCheckedChange}
              />
              <Label htmlFor={\`\${id}-\${node.id}\`}>{node.label}</Label>
            </div>
            {children && <div className="ms-6 space-y-3">{children}</div>}
          </Fragment>
        )}
        tree={initialTree}
      />
    </div>
  );
}
`;export{e as default};