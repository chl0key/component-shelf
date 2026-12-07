var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/toolbar.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Toolbar, {
  ToolbarButton,
  ToolbarGroup,
  ToolbarLink,
  ToolbarSeparator,
} from "./smooth-toolbar";
import { Bold, Italic, Underline } from "lucide-react";

const FeaturesDemo = () => (
  <div className="flex items-center justify-center p-8">
    <Toolbar>
      <ToolbarGroup aria-label="Text style">
        <ToolbarButton aria-label="Bold">
          <Bold className="size-4" />
        </ToolbarButton>
        <ToolbarButton aria-label="Italic">
          <Italic className="size-4" />
        </ToolbarButton>
        <ToolbarButton aria-label="Underline">
          <Underline className="size-4" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Actions">
        <ToolbarButton>Save</ToolbarButton>
        <ToolbarButton>Share</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#">Edited 2m ago</ToolbarLink>
    </Toolbar>
  </div>
);

const VerticalDemo = () => (
  <div className="flex items-center justify-center p-8">
    <Toolbar orientation="vertical">
      <ToolbarButton aria-label="Bold">
        <Bold className="size-4" />
      </ToolbarButton>
      <ToolbarButton aria-label="Italic">
        <Italic className="size-4" />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton>Save</ToolbarButton>
    </Toolbar>
  </div>
);

export const demoScenes = {
  Features: FeaturesDemo,
  Vertical: VerticalDemo,
};

function ToolbarDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ToolbarDemo />
    </div>
  );
}
`;export{e as default};