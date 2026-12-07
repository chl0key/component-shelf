var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/reviews-carousel.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { Review } from "./smooth-reviews-carousel";
import ReviewsCarousel from "./smooth-reviews-carousel";
import { somePeople } from "../smooth-lib/smoothui-data/people";

/**
 * The words are the demo; who said them comes from the shared cast, so a
 * reviewer here is the same person with the same job elsewhere in the docs.
 */
const BODIES = [
  "SmoothUI has completely transformed how I build user interfaces. The animations are smooth, the components are well-designed, and the documentation is excellent. Highly recommend!",
  "I've been using SmoothUI for my latest project and I'm impressed by the quality of the components. The spring animations feel natural and the API is intuitive.",
  "The best part about SmoothUI is how easy it is to customize. I can create beautiful, animated interfaces without spending hours on implementation details.",
  "As someone who values both aesthetics and performance, SmoothUI hits the perfect balance. The components are performant and look amazing.",
  "The carousel component is particularly impressive. The spring physics make the interactions feel natural and delightful. Great work!",
];

const sampleReviews: Review[] = somePeople(BODIES.length, 55).map(
  (person, index) => ({
    author: person.name,
    body: BODIES[index],
    id: index + 1,
    title: \`\${person.role} at \${person.company}\`,
  })
);

function ReviewsCarouselDemo() {
  return (
    <div className="flex min-h-[600px] w-full items-center justify-center overflow-visible p-8">
      <div className="w-full max-w-4xl overflow-visible">
        <ReviewsCarousel height="300px" reviews={sampleReviews} />
      </div>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ReviewsCarouselDemo />
    </div>
  );
}
`;export{e as default};