var e=`"use client";

// From Radiant (https://github.com/pbakaus/radiant/blob/main/static/video-outro.html), MIT. Copyright (c) 2025 Paul Bakaus.
// Adapted for Chloe's component shelf: the outro page is rebuilt as a React component. The CSS is kept (class names prefixed, fixed
// positioning made absolute so it fills its container), the script that built the lines and particles became JSX, and the
// name/url query params became props.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

const CSS = \`
.ro-root { position: relative; overflow: hidden; background: #0a0a0a; container-type: size; }
.ro-outro { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; animation: ro-fadeIn 1.2s ease-out both; }
@keyframes ro-fadeIn { from { opacity: 0; } to { opacity: 1; } }
.ro-glow { position: absolute; inset: 0; background: radial-gradient(ellipse at center 45%, rgba(200, 149, 108, 0.07) 0%, rgba(200, 149, 108, 0.02) 40%, transparent 70%); pointer-events: none; }
.ro-lines { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.ro-line { position: absolute; top: 50%; left: 50%; width: 1px; height: 80px; background: linear-gradient(to bottom, transparent, rgba(200, 149, 108, 0.06), transparent); transform-origin: top center; animation: ro-rotateLine 20s linear infinite; }
@keyframes ro-rotateLine { from { transform: rotate(var(--angle)) translateY(40px); } to { transform: rotate(calc(var(--angle) + 360deg)) translateY(40px); } }
.ro-wordmark { font-family: 'Inter', -apple-system, system-ui, sans-serif; font-size: clamp(36px, 6cqw, 80px); font-weight: 300; letter-spacing: 0.05em; color: #c8956c; }
.ro-divider { width: min(200px, 30cqw); height: 1px; background: rgba(200, 149, 108, 0.25); }
.ro-name { font-family: 'Inter', -apple-system, system-ui, sans-serif; font-size: clamp(14px, 2.5cqw, 24px); font-weight: 300; color: rgba(232, 224, 216, 0.7); letter-spacing: 0.05em; }
.ro-url { font-family: 'Inter', -apple-system, system-ui, sans-serif; font-size: clamp(10px, 1.6cqw, 16px); font-weight: 400; color: rgba(200, 149, 108, 0.5); letter-spacing: 0.03em; margin-top: 12px; animation: ro-fadeIn 1s ease-out 0.5s both; }
.ro-particles { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.ro-particle { position: absolute; width: 2px; height: 2px; border-radius: 50%; background: rgba(200, 149, 108, 0.4); animation: ro-float linear infinite; }
@keyframes ro-float { from { transform: translateY(0); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } to { transform: translateY(-100cqh); opacity: 0; } }
.ro-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%); pointer-events: none; }
\`;

export type RadiantVideoOutroProps = {
  /** Large word at the top. */
  wordmark?: string;
  /** Line under the divider (the original shows the shader name). */
  name?: string;
  /** Small line at the bottom (the original shows the site URL). */
  url?: string;
  className?: string;
};

function makeParticles() {
  return Array.from({ length: 30 }, () => {
    const size = 1 + Math.random() * 2 + "px";
    return {
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      animationDuration: 8 + Math.random() * 12 + "s",
      animationDelay: -Math.random() * 15 + "s",
      width: size,
      height: size,
      opacity: 0.2 + Math.random() * 0.4,
    } satisfies CSSProperties;
  });
}

/** Radiant · Outro. A warm end card with a wordmark, rotating accent lines and rising particles. Give it a size. */
export function RadiantVideoOutro({ wordmark = "Radiant", name = "Radiant", url = "radiant-shaders.com", className }: RadiantVideoOutroProps) {
  const [particles] = useState(makeParticles);
  return (
    <div className={cn("ro-root", className)}>
      <style>{CSS}</style>
      <div className="ro-glow" />
      <div className="ro-lines">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="ro-line" style={{ "--angle": i * 30 + "deg", animationDelay: -i * 1.7 + "s" } as CSSProperties} />
        ))}
      </div>
      <div className="ro-particles">
        {particles.map((p, i) => (
          <div key={i} className="ro-particle" style={p} />
        ))}
      </div>
      <div className="ro-outro">
        <div className="ro-wordmark">{wordmark}</div>
        <div className="ro-divider" />
        <div className="ro-name">{name}</div>
        <div className="ro-url">{url}</div>
      </div>
      <div className="ro-vignette" />
    </div>
  );
}

export default RadiantVideoOutro;
`;export{e as default};