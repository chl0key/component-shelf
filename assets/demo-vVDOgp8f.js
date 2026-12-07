var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/src/examples/view-transition/ViewTransitionExample.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: upstream example used as the demo; imports point at shelf folders.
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

import { FilePlus2, FolderPlus, Plus } from "lucide-react";
import { useState } from "react";
import ViewTransition from "./ik-view-transition";

export default function ViewTransitionExample() {
  const [selected, setSelected] = useState("");
  return <div className="flex flex-col items-center gap-3">
    <ViewTransition trigger={<><Plus size={15} aria-hidden="true" /><span className="ml-2">Quick actions</span></>}>
      {({ close }) => <div className="space-y-1">{[{ label: "New document", Icon: FilePlus2 }, { label: "New folder", Icon: FolderPlus }].map(({ label, Icon }) => <button key={label} type="button" onClick={() => { setSelected(label); close(); }} className="flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-400 dark:text-neutral-200 dark:hover:bg-neutral-700"><Icon size={15} aria-hidden="true" />{label}</button>)}</div>}
    </ViewTransition>
    <p role="status" className="min-h-5 text-xs text-neutral-500 dark:text-neutral-400">{selected ? \`\${selected} selected\` : ""}</p>
  </div>;
}
`;export{e as default};