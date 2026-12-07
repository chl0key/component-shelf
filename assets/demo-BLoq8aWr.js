var e=`// From Origin UI (https://coss.com/origin/radio), MIT. Copyright (c) 2025 coss.com and Origin UI.
// Adapted for Chloe's component shelf: imports point at files in this folder.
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
import { useId } from "react";
import { Label } from "../origin-label/origin-label";
import { RadioGroup, RadioGroupItem } from "./origin-radio-group";

export default function Component() {
  const id = useId();
  return (
    <RadioGroup defaultValue="1">
      <div className="flex items-center gap-2">
        <RadioGroupItem id={\`\${id}-1\`} value="1" />
        <Label htmlFor={\`\${id}-1\`}>Option 1</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id={\`\${id}-2\`} value="2" />
        <Label htmlFor={\`\${id}-2\`}>Option 2</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id={\`\${id}-3\`} value="3" />
        <Label htmlFor={\`\${id}-3\`}>Option 3</Label>
      </div>
    </RadioGroup>
  );
}
`;export{e as default};