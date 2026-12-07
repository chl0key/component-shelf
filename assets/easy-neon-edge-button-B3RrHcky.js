var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/NeonEdgeButton.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: framer-motion imports now use motion/react, EasyUI theme tokens mapped to shelf tokens, helper files copied into this folder.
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

import React from 'react';
import { Zap } from 'lucide-react';
import { cn } from "@/lib/utils";

export interface NeonEdgeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  speed?: number;
  glow?: boolean;
}

export const NeonEdgeButton: React.FC<NeonEdgeButtonProps> = ({
  children = 'Deploy preview',
  speed = 1,
  glow = true,
  className,
  ...props
}) => {
  const duration = \`\${3 / speed}s\`;

  return (
    <button
      type="button"
      className={cn(
        'outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-1 group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-[10px] p-[1px] text-sm font-medium text-[#FAFAFA] transition-all cursor-pointer active:scale-[0.98]',
        glow && 'shadow-[0_0_24px_-10px_rgba(255,255,255,0.4)]',
        className
      )}
      {...props}
    >
      <style>{\`
        @keyframes easyui-neon-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .easyui-neon-beam { animation: none !important; opacity: 0.4 !important; }
        }
      \`}</style>
      
      {/* Dynamic Animated Border Beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[200%] overflow-hidden"
      >
        <span
          className="easyui-neon-beam absolute inset-0 block"
          style={{
            background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 280deg, rgba(255,255,255,0.85) 340deg, transparent 360deg)',
            animation: \`easyui-neon-rotate \${duration} linear infinite\`,
          }}
        />
      </span>

      {/* Button Interior Surface */}
      <span className="relative z-10 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[9px] bg-[#050505] px-5 py-2.5 transition-colors group-hover:bg-[#0B0B0B]">
        <Zap className="h-4 w-4 text-[#E5E5E5] transition-transform duration-300 group-hover:scale-110" />
        <span className="select-none">{children}</span>
      </span>
    </button>
  );
};

`;export{e as default};