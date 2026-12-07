var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/chat-tasks.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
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
import { ChatTasks, type ChatTask } from "../diorama-chat-tasks/diorama-chat-tasks";
import { Button } from "../diorama-button/diorama-button";

const labels = [
  { id: "brief", label: "Read the brief" },
  { id: "draft", label: "Draft the layout" },
  { id: "review", label: "Review the details" },
];

export default function Demo() {
  const [step, setStep] = useState(1);
  const isComplete = step >= labels.length;
  const tasks: ChatTask[] = labels.map((task, index) =>
    index < step ? { ...task, status: "done" } : index === step ? { ...task, status: "current" } : { ...task, status: "pending" },
  );
  return (
    <div className="diorama-scope w-full max-w-md">
      <div className="flex w-full flex-col items-start gap-md">
        <ChatTasks
          status={isComplete ? "complete" : "running"}
          label="Build the project"
          count={\`\${Math.min(step + 1, labels.length)} of \${labels.length}\`}
          className="w-full"
          statusLabels={{ done: "Done", current: "In progress", pending: "Pending" }}
          tasks={tasks}
        />
        <Button variant="outline" onClick={() => setStep(isComplete ? 0 : step + 1)}>
          {isComplete ? "Start again" : "Finish this step"}
        </Button>
      </div>
    </div>
  );
}
`;export{e as default};