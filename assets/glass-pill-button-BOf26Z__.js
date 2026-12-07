var e=`// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/section-elements/SectionElements.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: extracted the Dark Glass Button (Rectangle Buttons "dark-pill") from Section Elements; label and onClick props added.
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

import type { CSSProperties, MouseEventHandler, ReactNode } from "react";

import "./glass-pill-button.css";

export type GlassPillButtonProps = {
  label?: ReactNode;
  mode?: "light" | "dark";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  style?: CSSProperties;
};

function classNames(base: string, className?: string) {
  return className ? \`\${base} \${className}\` : base;
}

function SectionButton({ children = "Sign up", className = "", type = "button", onClick }: { children?: ReactNode; className?: string; type?: "button" | "submit"; onClick?: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <button className={\`section-button \${className}\`.trim()} type={type} onClick={onClick}>
      <span className="section-button__title">{children}</span>
      <span className="section-button__circle" aria-hidden="true" />
    </button>
  );
}

export function GlassPillButton({ label = "Sign up", mode = "dark", onClick, className, style }: GlassPillButtonProps) {
  return (
    <div className={classNames("section-element section-element--glass-button", className)} data-mode={mode} style={style}>
      <SectionButton onClick={onClick}>{label}</SectionButton>
    </div>
  );
}
`;export{e as default};