var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/icon-swap.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; griddy's Copy and Check glyphs swapped for lucide-react's.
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
import { Check, Copy } from "lucide-react";
import { IconSwap } from "../diorama-icon-swap/diorama-icon-swap";
import { Button } from "../diorama-button/diorama-button";

export default function Demo() {
  const [isCopied, setIsCopied] = useState(false);
  return (
    <div className="diorama-scope">
      <Button
        variant="secondary"
        icon={<IconSwap icons={{ copy: <Copy />, check: <Check /> }} show={isCopied ? "check" : "copy"} />}
        onClick={() => setIsCopied((copied) => !copied)}
      >
        {isCopied ? "Copied" : "Copy link"}
      </Button>
    </div>
  );
}
`;export{e as default};