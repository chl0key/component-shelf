var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/merging-bubbles), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf.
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

import {
  MergingBubbles,
  NextLogo,
  VercelLogo,
} from "./cult-merging-bubbles"

function MergingBubblesDemo() {
  return (
    <div className="flex flex-col items-center gap-8 p-6">
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">Small</p>
        <MergingBubbles
          size="sm"
          startIcon={<NextLogo />}
          endIcon={<VercelLogo />}
        />
      </div>
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">Medium</p>
        <MergingBubbles
          size="md"
          startIcon={<NextLogo />}
          endIcon={<VercelLogo />}
        />
      </div>
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">Large</p>
        <MergingBubbles
          size="lg"
          startIcon={<NextLogo />}
          endIcon={<VercelLogo />}
        />
      </div>
    </div>
  )
}

export default MergingBubblesDemo
`;export{e as default};