var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/background-gradient/mint-lagoon-background.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export interface MintLagoonBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const MintLagoonBackground = forwardRef<
  HTMLDivElement,
  MintLagoonBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="mint-lagoon-background"
      className={cn("relative isolate overflow-hidden bg-[#F8FFFE]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 blur-xl"
      >
        <div className="absolute inset-0 bg-[#F8FFFE]" />

        <div className="absolute top-[-18%] left-[22%] h-[72%] w-[72%] rounded-full bg-[#6EE7B7] opacity-75 blur-3xl" />

        <div className="absolute top-[12%] -right-[12%] h-[60%] w-[60%] rounded-full bg-[#2DD4BF] opacity-68 blur-3xl" />

        <div className="absolute bottom-[-28%] left-[-8%] h-[68%] w-[68%] rounded-full bg-[#22D3EE] opacity-62 blur-3xl" />

        <div className="absolute right-[18%] bottom-[4%] h-[54%] w-[54%] rounded-full bg-[#A7F3D0] opacity-72 blur-3xl" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#0F766E_1px,transparent_1px)] [background-size:5px_5px] opacity-[0.028]"
      />

      {children}
    </div>
  );
});

MintLagoonBackground.displayName = "MintLagoonBackground";

export { MintLagoonBackground };
`;export{e as default};