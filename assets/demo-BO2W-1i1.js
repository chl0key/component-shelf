var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/animated-tabs.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { AnimatedTabs } from "./easy-animated-tabs";

export default function Demo() {
return (
        <div className="py-8 flex flex-col items-center justify-center">
          <AnimatedTabs
            tabs={[
              {
                id: 'tab1',
                label: 'Overview',
                content: (
                  <div className="text-xs text-muted-foreground p-4 bg-muted rounded-xl border border-border dark:bg-[#141414] dark:border-[#1F1F1F] dark:text-[#A1A1A1]">
                    Overview metrics & telemetry
                  </div>
                ),
              },
              {
                id: 'tab2',
                label: 'Integration',
                content: (
                  <div className="text-xs text-muted-foreground p-4 bg-muted rounded-xl border border-border dark:bg-[#141414] dark:border-[#1F1F1F] dark:text-[#A1A1A1]">
                    Next.js App Router setup
                  </div>
                ),
              },
              {
                id: 'tab3',
                label: 'Security',
                content: (
                  <div className="text-xs text-muted-foreground p-4 bg-muted rounded-xl border border-border dark:bg-[#141414] dark:border-[#1F1F1F] dark:text-[#A1A1A1]">
                    Zero external runtime network dependencies
                  </div>
                ),
              },
            ]}
            defaultTab="tab1"
          />
        </div>
      );
}
`;export{e as default};