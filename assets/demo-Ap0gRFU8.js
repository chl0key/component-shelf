var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/presence.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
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
import { Presence } from "../diorama-presence/diorama-presence";
import { Button } from "../diorama-button/diorama-button";

const TASKS = ["Pick a typeface", "Set the grid", "Choose a palette", "Draw the icons", "Write the copy"];

export default function Demo() {
  const [tasks, setTasks] = useState(TASKS.slice(0, 3));
  const next = TASKS.find((task) => !tasks.includes(task));
  return (
    <div className="diorama-scope">
      <div className="flex w-80 max-w-full flex-col gap-md">
        <ul className="flex flex-col rounded-md border border-edge-subtle bg-surface">
          <Presence kind="collapse">
            {tasks.map((task) => (
              <li key={task} className="flex items-center justify-between gap-md border-b border-edge-subtle px-md py-sm last:border-b-0">
                <span className="text-label-md text-ink-primary">{task}</span>
                <Button variant="ghost" onClick={() => setTasks((all) => all.filter((t) => t !== task))}>
                  Done
                </Button>
              </li>
            ))}
          </Presence>
        </ul>
        <div>
          <Button variant="secondary" isDisabled={!next} onClick={() => next && setTasks((all) => [...all, next])}>
            Add a task
          </Button>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};