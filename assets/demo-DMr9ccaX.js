var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/drawer.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; the drawer portals into the scope element.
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
import { Drawer } from "../diorama-drawer/diorama-drawer";
import { Button } from "../diorama-button/diorama-button";
import { Radio } from "../diorama-radio/diorama-radio";

export default function Demo() {
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setScope} className="diorama-scope">
      <Drawer>
        <Drawer.Trigger render={<Button variant="outline">Choose a view</Button>}></Drawer.Trigger>
        <Drawer.Content label="Project view" handleLabel="Resize project view" snapPoints={[0.5, 0.9]} container={scope}>
          <Drawer.Body>
            <Drawer.Title>Project view</Drawer.Title>
            <Radio.Group label="Layout" defaultValue="grid">
              <Radio value="grid">Grid</Radio>
              <Radio value="list">List</Radio>
            </Radio.Group>
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.Close render={<Button>Done</Button>}></Drawer.Close>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </div>
  );
}
`;export{e as default};