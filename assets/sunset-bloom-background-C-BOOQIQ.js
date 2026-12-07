var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/background-gradient/sunset-bloom-background.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export interface SunsetBloomBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const SunsetBloomBackground = forwardRef<
  HTMLDivElement,
  SunsetBloomBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sunset-bloom-background"
      className={cn("relative isolate overflow-hidden bg-[#FFFAF5]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 blur-xl"
      >
        <div className="absolute inset-0 bg-[#FFFAF5]" />

        <div className="absolute top-[20%] -left-[14%] h-[66%] w-[66%] rounded-full bg-[#FB923C] opacity-72 blur-3xl" />

        <div className="absolute top-[-12%] right-[8%] h-[62%] w-[62%] rounded-full bg-[#FACC15] opacity-68 blur-3xl" />

        <div className="absolute bottom-[-18%] left-[38%] h-[58%] w-[58%] rounded-full bg-[#F43F5E] opacity-55 blur-3xl" />

        <div className="absolute right-[-10%] bottom-[16%] h-[64%] w-[64%] rounded-full bg-[#F59E0B] opacity-62 blur-3xl" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#000_1px,transparent_1px)] [background-size:4px_4px] opacity-[0.032]"
      />

      {children}
    </div>
  );
});

SunsetBloomBackground.displayName = "SunsetBloomBackground";

export { SunsetBloomBackground };
`;export{e as default};