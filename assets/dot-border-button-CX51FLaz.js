var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/dot-border-button.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: rebuilt as a React component with a prefixed co-located stylesheet; the wrapper link became a span around a real button, the full-page black backdrop is dropped, ThreeUI's light-mode colour swap is a mode prop, and the white button keeps a dark label so it stays readable.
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
import "./dot-border-button.css";

export type DotBorderButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label?: string;
  /** Dark suits a dark page (the authored look); light swaps the white strokes for near-black ones. */
  mode?: "dark" | "light";
  wrapperClassName?: string;
};

export function DotBorderButton({ label = "Start Creating", mode = "dark", className, wrapperClassName, type = "button", ...props }: DotBorderButtonProps) {
  return (
    <span className={cn("tui-dbb", wrapperClassName)} data-mode={mode}>
      <span className="tui-dbb-line tui-dbb-horizontal tui-dbb-top" aria-hidden="true" />
      <span className="tui-dbb-line tui-dbb-vertical tui-dbb-right" aria-hidden="true" />
      <span className="tui-dbb-line tui-dbb-horizontal tui-dbb-bottom" aria-hidden="true" />
      <span className="tui-dbb-line tui-dbb-vertical tui-dbb-left" aria-hidden="true" />
      <span className="tui-dbb-dot tui-dbb-dot-tl" aria-hidden="true" />
      <span className="tui-dbb-dot tui-dbb-dot-tr" aria-hidden="true" />
      <span className="tui-dbb-dot tui-dbb-dot-br" aria-hidden="true" />
      <span className="tui-dbb-dot tui-dbb-dot-bl" aria-hidden="true" />
      <button type={type} className={cn("tui-dbb-btn", className)} {...props}>
        <span>{label}</span>
        <svg className="tui-dbb-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.6744 11.4075L15.7691 17.1233C15.7072 17.309 15.5586 17.4529 15.3709 17.5087L3.69348 20.9803C3.22819 21.1186 2.79978 20.676 2.95328 20.2155L6.74467 8.84131C6.79981 8.67588 6.92419 8.54263 7.08543 8.47624L12.472 6.25822C12.696 6.166 12.9535 6.21749 13.1248 6.38876L17.5294 10.7935C17.6901 10.9542 17.7463 11.1919 17.6744 11.4075Z" />
          <path d="M3.2959 20.6016L9.65986 14.2376" />
          <path d="M17.7917 11.0557L20.6202 8.22724C21.4012 7.44619 21.4012 6.17986 20.6202 5.39881L18.4989 3.27749C17.7178 2.49645 16.4515 2.49645 15.6704 3.27749L12.842 6.10592" />
          <path d="M11.7814 12.1163C11.1956 11.5305 10.2458 11.5305 9.66004 12.1163C9.07426 12.7021 9.07426 13.6519 9.66004 14.2376C10.2458 14.8234 11.1956 14.8234 11.7814 14.2376C12.3671 13.6519 12.3671 12.7021 11.7814 12.1163Z" />
        </svg>
      </button>
    </span>
  );
}
`;export{e as default};