var e=`// From Cult UI (https://www.cult-ui.com/docs/components/bg-animated-fractal-dot-grid), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: demo rewritten for the shelf (the upstream demo needed packages or shadcn/ui pieces the shelf does not have); sample content follows the upstream demo where there was one.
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

import { FractalDotGrid } from "./cult-bg-animated-fractal-dot-grid";

export default function Demo() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-lg bg-neutral-950">
      <FractalDotGrid dotSize={4} dotSpacing={18} dotColor="rgba(255,255,255,0.6)" glowColor="rgba(125,211,252,1)" />
    </div>
  );
}
`;export{e as default};