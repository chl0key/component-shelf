var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/background-gradient/linen-weave-background.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils.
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

export interface LinenWeaveBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const LinenWeaveBackground = forwardRef<
  HTMLDivElement,
  LinenWeaveBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="linen-weave-background"
      className={cn("relative isolate overflow-hidden bg-[#F7F3ED]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#FAF6F0_0%,#F3EDE4_48%,#EFE8DE_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:repeating-linear-gradient(45deg,rgba(120,98,72,0.08)_0px,rgba(120,98,72,0.08)_1px,transparent_1px,transparent_6px),repeating-linear-gradient(-45deg,rgba(120,98,72,0.06)_0px,rgba(120,98,72,0.06)_1px,transparent_1px,transparent_6px)] opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_center,transparent_58%,rgba(120,98,72,0.08)_100%)]"
      />

      {children}
    </div>
  );
});

LinenWeaveBackground.displayName = "LinenWeaveBackground";

export { LinenWeaveBackground };
`;export{e as default};