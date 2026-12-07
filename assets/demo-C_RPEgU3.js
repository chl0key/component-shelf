var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-task-list.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AITaskList, {
  type AITask,
} from "./smooth-ai-task-list";
import { useEffect, useState } from "react";

const STEP_MS = 1400;

const buildTasks = (progress: number): AITask[] => {
  const statusAt = (index: number): AITask["status"] => {
    if (index < progress) {
      return "done";
    }
    if (index === progress) {
      return "running";
    }
    return "pending";
  };

  return [
    {
      children: [
        {
          id: "verify-ids",
          label: "Match tax and contact IDs",
          note: "12/12",
          status: statusAt(0),
        },
        {
          id: "verify-stale",
          label: "Flag stale records",
          note: "0",
          status: statusAt(0),
        },
      ],
      id: "verify",
      label: "Verify vendor records",
      note: "12 suppliers",
      status: statusAt(0),
    },
    {
      children: [
        {
          id: "reorder-pos",
          label: "Read the POS export",
          note: "3 files",
          status: statusAt(1),
        },
        {
          id: "reorder-risk",
          label: "Score stockout risk",
          note: "68%",
          status: statusAt(1),
        },
      ],
      id: "reorder",
      label: "Build reorder task list",
      note: "7 SKUs",
      status: statusAt(1),
    },
    {
      id: "email",
      label: "Draft supplier emails",
      note: "2 messages",
      status: progress > 2 ? "failed" : statusAt(2),
    },
  ];
};

const Example = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setProgress((current) => (current + 1) % 4),
      STEP_MS
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto w-full max-w-md p-8">
      {/* Only the running row animates. Completed rows settle and go quiet. */}
      <AITaskList label="Reorder run" tasks={buildTasks(progress)} />
    </div>
  );
};

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <Example />
    </div>
  );
}
`;export{e as default};