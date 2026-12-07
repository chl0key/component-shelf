var e=`// From Cult UI (https://www.cult-ui.com/docs/components/grid-beam), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { GridBeam } from "./cult-grid-beam";

const cells = [
  { label: "Latency", value: "12ms" },
  { label: "Throughput", value: "2.4k" },
  { label: "Uptime", value: "99.97%" },
  { label: "Requests", value: "847k" },
  { label: "Errors", value: "0.03%" },
  { label: "Regions", value: "14" },
];

export default function Demo() {
  return (
    <div className="w-full max-w-lg p-4">
      <GridBeam rows={2} cols={3} colorVariant="colorful" theme="auto" borderRadius={12} className="h-48 border bg-card/40">
        <div className="grid h-full grid-cols-3 grid-rows-2">
          {cells.map((c) => (
            <div key={c.label} className="flex flex-col justify-center p-4">
              <span className="text-xs text-muted-foreground">{c.label}</span>
              <span className="text-lg font-semibold">{c.value}</span>
            </div>
          ))}
        </div>
      </GridBeam>
    </div>
  );
}
`;export{e as default};