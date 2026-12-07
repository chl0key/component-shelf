var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/wave-text.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import WaveText from "./smooth-wave-text";

const Example = () => (
  <div className="flex min-h-[300px] flex-col items-center justify-center space-y-8">
    <div className="space-y-4 text-center">
      <div className="space-y-6">
        <div className="font-bold text-3xl">
          <WaveText amplitude={12} duration={1.0} staggerDelay={0.04}>
            SmoothUI Components
          </WaveText>
        </div>

        <div className="text-xl">
          <WaveText amplitude={8} duration={1.2} staggerDelay={0.05}>
            Beautiful animations made easy
          </WaveText>
        </div>

        <div className="text-gray-600 text-lg dark:text-gray-300">
          <WaveText amplitude={6} duration={1.4} staggerDelay={0.06}>
            Smooth wave animations for your text!
          </WaveText>
        </div>
      </div>
    </div>
  </div>
);

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <Example />
    </div>
  );
}
`;export{e as default};