var e=`import { useState } from "react";
import { AISidebar, type SidebarResource } from "./beui-ai-sidebar";

const resources: SidebarResource[] = [
  {
    id: "project",
    label: "Website redesign",
    kind: "project",
    children: [
      { id: "brief", label: "Project brief", kind: "file" },
      { id: "research", label: "Research links", kind: "bookmark" },
    ],
  },
  { id: "notes", label: "Meeting notes", kind: "folder", children: [{ id: "kickoff", label: "Kickoff", kind: "file" }] },
  { id: "archive", label: "Archive", kind: "folder" },
];

// Upstream shows this inside beUI's Animated Sidebar; here it sits in a plain panel.
export default function Demo() {
  const [items, setItems] = useState(resources);
  return (
    <div className="w-[260px] rounded-2xl border border-border bg-background p-2">
      <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">Resources</p>
      <AISidebar items={items} onItemsChange={setItems} defaultExpandedIds={["project"]} onMove={async () => {}} />
    </div>
  );
}
`;export{e as default};