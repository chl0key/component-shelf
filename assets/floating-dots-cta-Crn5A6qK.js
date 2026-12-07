var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/floating-dots-cta.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the button is rebuilt as a React component with Tailwind v4 classes; the Tailwind CDN script and the preview page's centering script are dropped.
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

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import "./floating-dots-cta.css";

export type FloatingDotsCtaProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label?: string };

export function FloatingDotsCta({ label = "Sign Up", className, type = "button", ...props }: FloatingDotsCtaProps) {
  return (
    <button type={type} className={cn("tui-fdcta", className)} {...props}>
      <span className="tui-fdcta-points" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => <i key={index} className="tui-fdcta-point" />)}
      </span>
      <span className="tui-fdcta-inner">
        {label}
        <svg className="tui-fdcta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </button>
  );
}
`;export{e as default};