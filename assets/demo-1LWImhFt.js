var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/accordion.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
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

import { Accordion } from "../diorama-accordion/diorama-accordion";

export default function Demo() {
  return (
    <div className="diorama-scope w-full max-w-md">
      <Accordion headingLevel={3} defaultValue={["source"]}>
        <Accordion.Item value="source"><Accordion.Trigger>Can I change the source?</Accordion.Trigger><Accordion.Panel>Yes. The components live in your project, ready to read and adapt.</Accordion.Panel></Accordion.Item>
        <Accordion.Item value="brand"><Accordion.Trigger>Can I use my own brand?</Accordion.Trigger><Accordion.Panel>Use the shared tokens to bring your colours, type and shape into the system.</Accordion.Panel></Accordion.Item>
        <Accordion.Item value="agents"><Accordion.Trigger>Can my agent use the library?</Accordion.Trigger><Accordion.Panel>Each component has a Markdown reference with its API and composition guidance.</Accordion.Panel></Accordion.Item>
      </Accordion>
    </div>
  );
}
`;export{e as default};