var e=`// From Cult UI (https://www.cult-ui.com/docs/components/expandable-screen), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: demo rewritten for the shelf (the upstream demo needed packages or shadcn/ui pieces the shelf does not have); sample content follows the upstream demo where there was one.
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

import { ExpandableScreen, ExpandableScreenContent, ExpandableScreenTrigger } from "./cult-expandable-screen";

export default function Demo() {
  return (
    <ExpandableScreen layoutId="cta-card" triggerRadius="100px" contentRadius="24px">
      <div className="flex flex-col items-center gap-4 p-10 text-center">
        <h3 className="text-2xl font-medium tracking-tight">Join the waitlist</h3>
        <ExpandableScreenTrigger>
          <div className="bg-primary px-6 py-3 text-primary-foreground">Get early access</div>
        </ExpandableScreenTrigger>
      </div>
      <ExpandableScreenContent className="bg-primary">
        <div className="mx-auto flex h-full max-w-xl flex-col justify-center gap-4 p-10 text-primary-foreground">
          <h2 className="text-4xl font-medium tracking-tight">Reserve your spot</h2>
          <p className="text-primary-foreground/80">This panel grows out of the button and fills the screen. Use the close button to shrink it back.</p>
        </div>
      </ExpandableScreenContent>
    </ExpandableScreen>
  );
}
`;export{e as default};