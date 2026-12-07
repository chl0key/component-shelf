var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/icons/annotations/loop-arrow.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: IconProps type inlined, cn import pointed at @/lib/utils.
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

import type { SVGProps } from "react";

type IconProps = {
  size?: number | string;
  color?: string;
  className?: string;
} & SVGProps<SVGSVGElement>;

import { cn } from "@/lib/utils";

const CURVE_END = { x: 58.5, y: 17.5 };
const TIP = { x: 71.5, y: 12 };
const BASE_HALF = 3.25;

const dx = TIP.x - CURVE_END.x;
const dy = TIP.y - CURVE_END.y;
const len = Math.hypot(dx, dy);
const ux = dx / len;
const uy = dy / len;
const px = -uy;
const py = ux;

const baseLeft = {
  x: CURVE_END.x + px * BASE_HALF,
  y: CURVE_END.y + py * BASE_HALF,
};
const baseRight = {
  x: CURVE_END.x - px * BASE_HALF,
  y: CURVE_END.y - py * BASE_HALF,
};

export const LoopArrow = ({
  size,
  color = "currentColor",
  className,
  ...props
}: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 88 56"
    fill="none"
    overflow="visible"
    width={size}
    height={size}
    className={cn("shrink-0 overflow-visible", className)}
    {...props}
  >
    <path
      d={\`M 6 44 C 24 42, 44 24, \${CURVE_END.x} \${CURVE_END.y}\`}
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeDasharray="3 2.5"
      vectorEffect="non-scaling-stroke"
    />
    <path
      d={\`M \${TIP.x} \${TIP.y} L \${baseLeft.x} \${baseLeft.y} L \${baseRight.x} \${baseRight.y} Z\`}
      fill={color}
    />
  </svg>
);
`;export{e as default};