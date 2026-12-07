var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/background-gradient/coral-glow-background.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export interface CoralGlowBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const CoralGlowBackground = forwardRef<
  HTMLDivElement,
  CoralGlowBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="coral-glow-background"
      className={cn("relative isolate overflow-hidden bg-[#FFFBF9]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 blur-xl"
      >
        <div className="absolute inset-0 bg-[#FFFBF9]" />

        <div className="absolute top-[6%] -left-[8%] h-[68%] w-[62%] rounded-full bg-[#FDA4AF] opacity-75 blur-3xl" />

        <div className="absolute top-[18%] right-[-6%] h-[58%] w-[58%] rounded-full bg-[#FDBA74] opacity-70 blur-3xl" />

        <div className="absolute bottom-[-24%] left-[30%] h-[64%] w-[64%] rounded-full bg-[#FB7185] opacity-60 blur-3xl" />

        <div className="absolute right-[14%] bottom-[8%] h-[52%] w-[52%] rounded-full bg-[#FDE68A] opacity-65 blur-3xl" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#000_1px,transparent_1px)] [background-size:4px_4px] opacity-[0.03]"
      />

      {children}
    </div>
  );
});

CoralGlowBackground.displayName = "CoralGlowBackground";

export { CoralGlowBackground };
`;export{e as default};