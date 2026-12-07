var e=`// From Origin UI (https://coss.com/origin/tooltip), MIT. Copyright (c) 2025 coss.com and Origin UI.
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
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../origin-tooltip/origin-tooltip";

export default function Component() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Chart
          </Button>
        </TooltipTrigger>
        <TooltipContent className="py-2">
          <div className="space-y-2">
            <div className="font-medium text-[13px]">Tuesday, Aug 13</div>
            <div className="flex items-center gap-2 text-xs">
              <svg
                aria-hidden="true"
                className="shrink-0 text-indigo-500"
                fill="currentColor"
                height="8"
                viewBox="0 0 8 8"
                width="8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span className="flex grow gap-2">
                Sales <span className="ml-auto">$40</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <svg
                aria-hidden="true"
                className="shrink-0 text-purple-500"
                fill="currentColor"
                height="8"
                viewBox="0 0 8 8"
                width="8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span className="flex grow gap-2">
                Revenue <span className="ml-auto">$74</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <svg
                aria-hidden="true"
                className="shrink-0 text-rose-500"
                fill="currentColor"
                height="8"
                viewBox="0 0 8 8"
                width="8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span className="flex grow gap-2">
                Costs <span className="ml-auto">$410</span>
              </span>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
`;export{e as default};