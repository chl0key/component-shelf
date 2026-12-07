var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/background-gradient/sand-drift-background.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export interface SandDriftBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const SandDriftBackground = forwardRef<
  HTMLDivElement,
  SandDriftBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sand-drift-background"
      className={cn("relative isolate overflow-hidden bg-[#F4EDE4]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#FAF4EC_0%,#F0E4D6_52%,#E8D8C8_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -bottom-[28%] -left-[12%] h-[62%] w-[88%] rounded-[100%] bg-[#E8C9A8] opacity-70 blur-sm" />
        <div className="absolute -bottom-[22%] left-[18%] h-[48%] w-[72%] rounded-[100%] bg-[#DDB892] opacity-55 blur-sm" />
        <div className="absolute -right-[8%] -bottom-[18%] h-[54%] w-[64%] rounded-[100%] bg-[#C9A882] opacity-45 blur-sm" />
        <div className="absolute top-[8%] right-[12%] h-[34%] w-[42%] rounded-[100%] bg-[#F5E6D3] opacity-80 blur-md" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#8B7355_1px,transparent_1px)] [background-size:3px_3px] opacity-[0.05]"
      />

      {children}
    </div>
  );
});

SandDriftBackground.displayName = "SandDriftBackground";

export { SandDriftBackground };
`;export{e as default};