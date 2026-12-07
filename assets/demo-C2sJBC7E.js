var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/chat-sources.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; site-only specimen classes swapped for Tailwind layout classes; the popover portals into the scope element; links point at the Diorama site.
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
import { ChatSources } from "../diorama-chat-sources/diorama-chat-sources";

export default function Demo() {
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setScope} className="diorama-scope w-full max-w-md">
      <ChatSources.Provider
        container={scope}
        sources={[
          { id: "guide", kind: "libraryItem", title: "Component guide", origin: "Diorama UI", excerpt: "Compose components from source you own.", href: "https://ui.bydiorama.com/docs/" },
          { id: "tokens", kind: "file", title: "Brand tokens", origin: "Project library", excerpt: "Shared colours, spacing and type roles.", href: "https://ui.bydiorama.com/components/" },
        ]}
        labels={{ openSource: "Open source", previousSource: "Previous source", nextSource: "Next source", unavailable: "Unavailable" }}
      >
        <div className="flex w-full flex-col gap-md">
          <p className="text-body-sm">
            Built from the shared system <ChatSources.Citation sourceIds={["guide"]} />
          </p>
          <ChatSources label="Project sources" defaultIsOpen />
        </div>
      </ChatSources.Provider>
    </div>
  );
}
`;export{e as default};