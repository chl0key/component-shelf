var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/background-pattern/reverse-diagonal-box-pattern.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, base and line colours moved to theme tokens so it reads in light and dark.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ReverseDiagonalBoxPatternProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const ReverseDiagonalBoxPattern = forwardRef<
  HTMLDivElement,
  ReverseDiagonalBoxPatternProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="reverse-diagonal-box-pattern"
      className={cn(
        "relative isolate overflow-hidden bg-background [background-image:repeating-linear-gradient(-45deg,var(--border)_0,var(--border)_1px,transparent_0,transparent_50%)] [background-size:12px_12px]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});

ReverseDiagonalBoxPattern.displayName = "ReverseDiagonalBoxPattern";

export { ReverseDiagonalBoxPattern };
`;export{e as default};