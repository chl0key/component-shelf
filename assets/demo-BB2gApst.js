var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/drawer.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Drawer from "./smooth-drawer";
import SmoothButton from "../smooth-button/smooth-button";
import { useState } from "react";

type Side = "top" | "right" | "bottom" | "left";

const DrawerSideScene = ({ side }: { side: Side }) => {
  const [open, setOpen] = useState(false);
  const label = side.charAt(0).toUpperCase() + side.slice(1);

  return (
    <div className="flex items-center justify-center p-8">
      <SmoothButton onClick={() => setOpen(true)} variant="outline">
        Open {label}
      </SmoothButton>

      <Drawer
        description="Filters and sort options for this view."
        onOpenChange={setOpen}
        open={open}
        side={side}
        title="Filters"
      >
        <div className="space-y-3 py-4 text-sm">
          <p>Status · Active</p>
          <p>Owner · Anyone</p>
          <p>Updated · Last 7 days</p>
        </div>
      </Drawer>
    </div>
  );
};

const TopDemo = () => <DrawerSideScene side="top" />;
const RightDemo = () => <DrawerSideScene side="right" />;
const BottomDemo = () => <DrawerSideScene side="bottom" />;
const LeftDemo = () => <DrawerSideScene side="left" />;

export const demoScenes = {
  Bottom: BottomDemo,
  Features: RightDemo,
  Left: LeftDemo,
  Right: RightDemo,
  Top: TopDemo,
};

function DrawerDemo() {
  return <RightDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DrawerDemo />
    </div>
  );
}
`;export{e as default};