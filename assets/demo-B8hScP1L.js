var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../ll-resizable/ll-resizable"

function Example() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="h-64 max-w-md">
      <ResizablePanel defaultSize="50%">One</ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize" />
      <ResizablePanel defaultSize="50%">Two</ResizablePanel>
    </ResizablePanelGroup>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};