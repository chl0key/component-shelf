var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/inline-testimonials.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import type { Testimonial } from "./smooth-inline-testimonials";
import InlineTestimonials from "./smooth-inline-testimonials";
import { somePeople } from "../smooth-lib/smoothui-data/people";

// Three of the shared cast, so these faces and job titles match wherever else
// they turn up in the docs. The quotes belong to this demo's story, not to the
// people, so they stay here rather than in the dictionary.
const QUOTES = [
  {
    quote:
      "We shipped the new dashboard three weeks early, and nobody had to touch the data layer to do it.",
    rating: 5,
  },
  {
    quote:
      "The accessibility defaults meant our audit came back clean on the first try. Rare for a motion-heavy library.",
    rating: 5,
  },
  {
    quote:
      "I reviewed 40 screens in an afternoon. Every transition already behaved the same way.",
    rating: 4,
  },
];

const CAST = somePeople(QUOTES.length, 20);

const TESTIMONIALS: Testimonial[] = CAST.map((person, index) => ({
  avatar: \`\${person.avatar}?tr=w-128,h-128,f-auto\`,
  id: person.id,
  name: person.name,
  quote: QUOTES[index].quote,
  rating: QUOTES[index].rating,
  role: \`\${person.role}, \${person.company}\`,
}));

const [lead, engineer, reviewer] = CAST;

const STORY = \`The brief was small: make the dashboard feel fast. {{\${lead.id}}} ruled out a rewrite, so the team replaced the interaction layer instead. {{\${engineer.id}}} took the accessibility pass, and by the time {{\${reviewer.id}}} reviewed it, only copy tweaks were left.\`;

function InlineTestimonialsDemo() {
  return (
    <div className="flex min-h-[22rem] w-full items-center justify-center py-6">
      <div className="flex w-full max-w-xl flex-col gap-4">
        <span className="font-medium text-[11px] text-muted-foreground uppercase tracking-[0.14em]">
          Case study
        </span>

        <InlineTestimonials
          className="text-lg leading-8"
          testimonials={TESTIMONIALS}
          text={STORY}
        />
      </div>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <InlineTestimonialsDemo />
    </div>
  );
}
`;export{e as default};