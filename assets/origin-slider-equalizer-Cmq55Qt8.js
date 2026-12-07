var e=`// From Origin UI (https://coss.com/origin/slider), MIT. Copyright (c) 2025 coss.com and Origin UI.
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
import { Label } from "../origin-label/origin-label";
import { Slider } from "../origin-slider/origin-slider";

export default function Component() {
  return (
    <div className="space-y-4">
      <legend className="font-medium text-foreground text-sm">Equalizer</legend>
      <div className="flex h-48 justify-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <Slider
            aria-label="60 Hz"
            className="[&>:last-child>span]:h-6 [&>:last-child>span]:w-4 [&>:last-child>span]:rounded"
            defaultValue={[2]}
            max={5}
            min={-5}
            orientation="vertical"
            showTooltip
          />
          <Label className="flex w-0 justify-center text-muted-foreground text-xs">
            60
          </Label>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Slider
            aria-label="250 Hz"
            className="[&>:last-child>span]:h-6 [&>:last-child>span]:w-4 [&>:last-child>span]:rounded"
            defaultValue={[1]}
            max={5}
            min={-5}
            orientation="vertical"
            showTooltip
          />
          <Label className="flex w-0 justify-center text-muted-foreground text-xs">
            250
          </Label>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Slider
            aria-label="1k"
            className="[&>:last-child>span]:h-6 [&>:last-child>span]:w-4 [&>:last-child>span]:rounded"
            defaultValue={[-1]}
            max={5}
            min={-5}
            orientation="vertical"
            showTooltip
          />
          <Label className="flex w-0 justify-center text-muted-foreground text-xs">
            1k
          </Label>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Slider
            aria-label="4k"
            className="[&>:last-child>span]:h-6 [&>:last-child>span]:w-4 [&>:last-child>span]:rounded"
            defaultValue={[-3]}
            max={5}
            min={-5}
            orientation="vertical"
            showTooltip
          />
          <Label className="flex w-0 justify-center text-muted-foreground text-xs">
            4k
          </Label>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Slider
            aria-label="16k"
            className="[&>:last-child>span]:h-6 [&>:last-child>span]:w-4 [&>:last-child>span]:rounded"
            defaultValue={[2]}
            max={5}
            min={-5}
            orientation="vertical"
            showTooltip
          />
          <Label className="flex w-0 justify-center text-muted-foreground text-xs">
            16K
          </Label>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};