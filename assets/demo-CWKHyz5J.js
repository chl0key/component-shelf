var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/card.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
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

import { Card } from "../diorama-card/diorama-card";
import { Badge } from "../diorama-badge/diorama-badge";

export default function Demo() {
  return (
    <div className="diorama-scope w-full max-w-sm">
      <Card collapsible>
        <Card.Header headingLevel={3} subtitle="Updated just now">
          Brand guidelines
        </Card.Header>
        <Card.Body>
          <p>Colours, type and spacing for your next project.</p>
        </Card.Body>
        <Card.Footer>
          <Badge intent="success">Ready for review</Badge>
        </Card.Footer>
      </Card>
    </div>
  );
}
`;export{e as default};