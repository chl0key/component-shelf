var e=`import { useEffect, useState } from "react";
import { ToolCallChip } from "./tool-call-chip";

export default function Demo() {
  const [status, setStatus] = useState<"running" | "done">("running");
  useEffect(() => {
    const id = setInterval(() => setStatus((s) => (s === "running" ? "done" : "running")), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-start gap-2">
      <ToolCallChip name="notion.search" status={status} detail={'{ "query": "AI Radar v2" }'} />
      <ToolCallChip name="github.create_branch" status="done" detail={'{ "branch": "component-library" }'} />
      <ToolCallChip name="calendar.list_events" status="error" />
    </div>
  );
}
`;export{e as default};