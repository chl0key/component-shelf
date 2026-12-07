var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/morph-icon.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and focus-ring, overlay-surface and state-transition became smooth-* classes.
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

import MorphIcon, {
  type MorphIconVariant,
} from "./smooth-morph-icon";
import { useState } from "react";

const MorphIconScene = ({ variant }: { variant: MorphIconVariant }) => {
  const [active, setActive] = useState(false);

  return (
    <div className="flex items-center justify-center p-8">
      <button
        aria-label={\`Toggle \${variant} icon\`}
        className="rounded-lg p-3 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-brand,oklch(0.72_0.2_352.53))]"
        onClick={() => setActive((value) => !value)}
        type="button"
      >
        <MorphIcon active={active} size={32} variant={variant} />
      </button>
    </div>
  );
};

const SidebarDemo = () => <MorphIconScene variant="sidebar" />;
const ListDemo = () => <MorphIconScene variant="list" />;
const GridDemo = () => <MorphIconScene variant="grid" />;
const CompactDemo = () => <MorphIconScene variant="compact" />;
const MenuDemo = () => <MorphIconScene variant="menu" />;
const SearchDemo = () => <MorphIconScene variant="search" />;
const PlayDemo = () => <MorphIconScene variant="play" />;
const CheckDemo = () => <MorphIconScene variant="check" />;

export const demoScenes = {
  Check: CheckDemo,
  Compact: CompactDemo,
  Features: SidebarDemo,
  Grid: GridDemo,
  List: ListDemo,
  Menu: MenuDemo,
  Play: PlayDemo,
  Search: SearchDemo,
  Sidebar: SidebarDemo,
};

function MorphIconDemo() {
  return <SidebarDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <MorphIconDemo />
    </div>
  );
}
`;export{e as default};