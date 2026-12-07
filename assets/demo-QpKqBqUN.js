var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/faq.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { FAQ } from "./easy-faq";

export default function Demo() {
return (
        <div className="py-4 w-full max-w-2xl mx-auto">
          <FAQ
            allowMultiple={true}
            searchable={true}
            showCategories={true}
            defaultOpen={['faq-1']}
            items={[
              {
                id: 'faq-1',
                question: 'How do I add EasyUI components to my existing project?',
                answer:
                  'You can install any component directly using the official shadcn CLI: "npx shadcn@latest add Surajmaurya1/easyui/<component-name>".',
                category: 'Installation',
                badge: 'CLI',
              },
              {
                id: 'faq-2',
                question: 'What makes EasyUI animations feel natural?',
                answer:
                  'EasyUI uses physical spring simulations rather than standard CSS bezier ease curves.',
                category: 'Animation',
                badge: 'Physics',
              },
            ]}
          />
        </div>
      );
}
`;export{e as default};