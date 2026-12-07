var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/src/components/image-viewer/ImageViewer.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: demo written for the shelf from the upstream docs usage.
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

import ImageViewer from "./ik-image-viewer";

export default function Demo() {
  return (
    <div className="w-64"><ImageViewer src="https://images.unsplash.com/photo-1681747971529-32b0cb0b6b25?q=80&w=1200&auto=format&fit=crop" alt="Coastal photograph" caption="An afternoon by the sea" /></div>
  );
}
`;export{e as default};