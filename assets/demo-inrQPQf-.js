var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/chat-run-dock.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; site-only specimen classes swapped for Tailwind layout classes.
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
import { ChatRunDock, type ChatRun } from "../diorama-chat-run-dock/diorama-chat-run-dock";
import { Button } from "../diorama-button/diorama-button";

const initialRuns: ChatRun[] = [
  { id: "draft", name: "Project draft", activity: "Checking the layout", elapsed: "12s", value: 2, max: 3 },
  { id: "images", name: "Image set", activity: "Cropping the covers", elapsed: "4s", value: 1, max: 4 },
];

export default function Demo() {
  const [runs, setRuns] = useState(initialRuns);
  return (
    <div className="diorama-scope w-full max-w-md">
      <div className="flex w-full flex-col items-start gap-md">
        <ChatRunDock
          className="mx-0 w-full"
          aria-label="Active preview runs"
          runs={runs}
          onStopAction={(id) => setRuns((current) => current.filter((run) => run.id !== id))}
          stopLabel={(run) => \`Stop \${run.name}\`}
        />
        {runs.length === 0 ? (
          <>
            <p role="status">All runs stopped</p>
            <Button variant="outline" onClick={() => setRuns(initialRuns)}>
              Restart preview
            </Button>
          </>
        ) : null}
      </div>
    </div>
  );
}
`;export{e as default};