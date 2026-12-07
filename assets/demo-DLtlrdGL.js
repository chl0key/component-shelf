var e=`"use client";

// From shadcn/ui (https://ui.shadcn.com/docs/components/collapsible), MIT. Copyright (c) 2023 shadcn.
// Adapted for Chloe's component shelf: a short demo written for the shelf, based on the shadcn/ui docs example.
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

import { Button } from "../shadcn-button/shadcn-button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./shadcn-collapsible"

export default function Demo() {
  return (
    <Collapsible className="w-64 space-y-2 text-sm"><div className="flex items-center justify-between"><span className="font-medium">3 starred repositories</span><CollapsibleTrigger asChild><Button variant="ghost" size="sm">Toggle</Button></CollapsibleTrigger></div><div className="rounded-md border px-3 py-2">radix-ui/primitives</div><CollapsibleContent className="space-y-2"><div className="rounded-md border px-3 py-2">radix-ui/colors</div><div className="rounded-md border px-3 py-2">stitches/react</div></CollapsibleContent></Collapsible>
  )
}
`;export{e as default};