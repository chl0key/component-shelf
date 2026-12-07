var e=`// From Cult UI (https://www.cult-ui.com/docs/components/expandable), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { Clock, MapPin, Users } from "lucide-react";
import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableCardFooter,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableTrigger,
} from "./cult-expandable";

export default function Demo() {
  return (
    <div className="flex min-h-[520px] items-start justify-center p-4">
      <Expandable expandDirection="both" expandBehavior="replace" initialDelay={0.2}>
        <ExpandableTrigger>
          <ExpandableCard
            className="relative w-full"
            collapsedSize={{ width: 320, height: 220 }}
            expandedSize={{ width: 380, height: 420 }}
            hoverToExpand={false}
            expandDelay={200}
            collapseDelay={500}
          >
            <ExpandableCardHeader>
              <div className="flex flex-col items-start">
                <span className="mb-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600 dark:bg-red-900 dark:text-red-100">
                  In 15 mins
                </span>
                <h3 className="text-xl font-semibold">Design Sync</h3>
              </div>
            </ExpandableCardHeader>
            <ExpandableCardContent>
              <div className="mb-4 flex flex-col items-start gap-1 text-sm text-muted-foreground">
                <div className="flex items-center"><Clock className="mr-1 h-4 w-4" />1:30PM to 2:30PM</div>
                <ExpandableContent preset="blur-md">
                  <div className="flex items-center"><MapPin className="mr-1 h-4 w-4" />Conference Room A</div>
                </ExpandableContent>
              </div>
              <ExpandableContent preset="blur-md" stagger staggerChildren={0.2}>
                <p className="mb-4 text-sm">Weekly design sync to share updates and unblock each other.</p>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Users className="h-4 w-4" /> 4 attendees
                </div>
              </ExpandableContent>
            </ExpandableCardContent>
            <ExpandableCardFooter>
              <span className="text-xs text-muted-foreground">Click the card to expand</span>
            </ExpandableCardFooter>
          </ExpandableCard>
        </ExpandableTrigger>
      </Expandable>
    </div>
  );
}
`;export{e as default};