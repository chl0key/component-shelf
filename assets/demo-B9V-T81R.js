var e=`// From Origin UI (https://coss.com/origin/popover), MIT. Copyright (c) 2025 coss.com and Origin UI.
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
import { Button } from "../origin-button/origin-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./origin-popover";

export default function Component() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Tooltip-like popover</Button>
      </PopoverTrigger>
      <PopoverContent className="max-w-[280px] py-3 shadow-none" side="top">
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="font-medium text-[13px]">Popover with button</p>
            <p className="text-muted-foreground text-xs">
              I am a popover that would like to look like a tooltip. I
              can&lsquo;t be a tooltip because of the interactive element inside
              me.
            </p>
          </div>
          <Button className="h-7 px-2" size="sm">
            Know more
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
`;export{e as default};