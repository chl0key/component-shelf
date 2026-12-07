var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/tabs.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; the panels carry short visible text instead of screen-reader-only labels.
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

import { Tabs } from "../diorama-tabs/diorama-tabs";

export default function Demo() {
  return (
    <div className="diorama-scope w-full max-w-sm">
      <Tabs defaultValue="activity">
        <Tabs.List aria-label="Project views">
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="activity">Activity</Tabs.Tab>
          <Tabs.Tab value="files">Files</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview"><p className="pt-md text-body-sm text-ink-secondary">Project overview</p></Tabs.Panel>
        <Tabs.Panel value="activity"><p className="pt-md text-body-sm text-ink-secondary">Recent activity</p></Tabs.Panel>
        <Tabs.Panel value="files"><p className="pt-md text-body-sm text-ink-secondary">Project files</p></Tabs.Panel>
      </Tabs>
    </div>
  );
}
`;export{e as default};