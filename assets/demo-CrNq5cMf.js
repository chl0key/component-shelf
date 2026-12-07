var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/cursor-follower.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { CursorFollower } from "./easy-cursor-follower";

export default function Demo() {
return (
        <div className="py-12 flex flex-col items-center justify-center gap-6">
          <CursorFollower />
          <div className="max-w-md w-full p-8 rounded-2xl bg-card border border-border text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs text-muted-foreground font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Spring Tracked (stiffness: 450, damping: 32)</span>
            </div>
            <h3 className="text-xl font-semibold text-foreground">Interactive Follower Stage</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Move your pointer across this page to experience fluid spring-damped momentum and velocity scaling.
            </p>
          </div>
        </div>
      );
}
`;export{e as default};