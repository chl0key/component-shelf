var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/generate-button.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: rebuilt as a React component with a prefixed co-located stylesheet; the per-letter nth-child delays became an index variable so any label works, the glow hue is a prop, and the Tailwind CDN script and Poppins font link are dropped (Poppins is still named with fallbacks).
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

import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { cn } from "@/lib/utils";
import "./generate-button.css";

export type GenerateButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label?: string;
  /** Shown after the button is focused (clicked). */
  activeLabel?: string;
  /** Hue of the glow, in degrees. */
  hue?: number;
};

function Letters({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((letter, index) => (
        <span key={index} className="tui-gen-letter" style={{ "--tui-gen-i": index } as CSSProperties}>
          {letter === " " ? "\\u00a0" : letter}
        </span>
      ))}
    </>
  );
}

export function GenerateButton({ label = "Generate", activeLabel = "Generating", hue = 210, className, type = "button", style, ...props }: GenerateButtonProps) {
  return (
    <span className="tui-gen-wrapper">
      <button
        type={type}
        aria-label={label}
        className={cn("tui-gen-btn px-4 py-2 focus:outline-none", className)}
        style={{ "--tui-gen-hue": \`\${hue}deg\`, ...style } as CSSProperties}
        {...props}
      >
        <svg className="tui-gen-svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
        </svg>
        <span className="tui-gen-txt" aria-hidden="true">
          <span className="tui-gen-txt-1"><Letters text={label} /></span>
          <span className="tui-gen-txt-2"><Letters text={activeLabel} /></span>
        </span>
      </button>
    </span>
  );
}
`;export{e as default};