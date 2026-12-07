var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/package-box.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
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

import React, { useState } from 'react';
import { PackageBox } from "./easy-package-box";

export const PackageBoxDemoShowcase: React.FC = () => {
  const [themeMode, setThemeMode] = useState<'cardboard' | 'cream' | 'dark'>('cardboard');

  const themeColors = {
    cardboard: undefined,
    cream: { box: '#c7a379', tape: '#e8dcbe', paper: '#fffdfa', ink: '#1f1d1a', accent: '#d9532f' },
    dark: { box: '#3b322a', tape: '#5e5246', paper: '#1f1e1c', ink: '#f2ece4', accent: '#e0683b' },
  }[themeMode];

  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 p-2 sm:p-4 w-full max-w-xl mx-auto">
      {/* Mobile-first theme selector pills */}
      <div className="flex items-center gap-1.5 p-1 rounded-full bg-[var(--muted,rgba(0,0,0,0.04))] border border-[var(--border)] text-[11px]">
        {(['cardboard', 'cream', 'dark'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setThemeMode(mode)}
            className={\`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer \${
              themeMode === mode
                ? 'bg-[var(--foreground)] text-[var(--background)] shadow-xs'
                : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }\`}
          >
            {mode.charAt(0).toUpperCase() + mode.slice(1)}
          </button>
        ))}
      </div>

      <div className="w-full flex items-center justify-center overflow-hidden">
        <PackageBox
          key={themeMode}
          colors={themeColors}
          maxWidth={440}
        />
      </div>

      <p className="text-[11px] text-[var(--muted-foreground)] text-center px-2">
        Click or tap the box or button to unfold 3D flaps and reveal packing slip. Fully responsive on mobile.
      </p>
    </div>
  );
};

export default PackageBoxDemoShowcase;
`;export{e as default};