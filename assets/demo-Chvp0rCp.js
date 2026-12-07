var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/tabs.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import {
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsRoot,
  TabsTab,
} from "./smooth-tabs";

const FeaturesDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <TabsRoot className="w-full max-w-md" defaultValue="overview">
      <TabsList variant="underline">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="projects">Projects</TabsTab>
        <TabsTab value="account">Account</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel animated value="overview">
        Workspace stats and recent activity.
      </TabsPanel>
      <TabsPanel animated value="projects">
        Milestones, deadlines, and assignees.
      </TabsPanel>
      <TabsPanel animated value="account">
        Profile and notification preferences.
      </TabsPanel>
    </TabsRoot>
  </div>
);

const PillDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <TabsRoot className="w-full max-w-sm" defaultValue="day">
      <TabsList className="mx-auto" variant="pill">
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="week">Week</TabsTab>
        <TabsTab value="month">Month</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel className="text-center" value="day">
        Daily view
      </TabsPanel>
      <TabsPanel className="text-center" value="week">
        Weekly view
      </TabsPanel>
      <TabsPanel className="text-center" value="month">
        Monthly view
      </TabsPanel>
    </TabsRoot>
  </div>
);

const SegmentDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <TabsRoot className="w-full max-w-xs" defaultValue="list">
      <TabsList variant="segment">
        <TabsTab value="list">List</TabsTab>
        <TabsTab value="board">Board</TabsTab>
        <TabsTab value="calendar">Calendar</TabsTab>
        <TabsIndicator />
      </TabsList>
    </TabsRoot>
  </div>
);

const DisabledDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <TabsRoot className="w-full max-w-md" defaultValue="overview">
      <TabsList variant="underline">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab disabled value="billing">
          Billing
        </TabsTab>
        <TabsTab value="account">Account</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="overview">
        Billing is unavailable on this plan.
      </TabsPanel>
      <TabsPanel value="billing">Billing details.</TabsPanel>
      <TabsPanel value="account">Profile and preferences.</TabsPanel>
    </TabsRoot>
  </div>
);

export const demoScenes = {
  Disabled: DisabledDemo,
  Features: FeaturesDemo,
  Pill: PillDemo,
  Segment: SegmentDemo,
};

function TabsDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <TabsDemo />
    </div>
  );
}
`;export{e as default};