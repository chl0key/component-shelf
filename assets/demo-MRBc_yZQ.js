var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/dropdown-menu.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { DropdownMenuItemConfig } from "./smooth-dropdown-menu";
import DropdownMenu from "./smooth-dropdown-menu";
import SmoothButton from "../smooth-button/smooth-button";

const items: DropdownMenuItemConfig[] = [
  {
    key: "profile",
    label: "Profile",
    onSelect: () => {},
    shortcut: "\\u2318P",
  },
  {
    key: "settings",
    label: "Settings",
    onSelect: () => {},
    shortcut: "\\u2318,",
  },
  { key: "sep-1", label: "", separator: true },
  {
    children: [
      { key: "invite", label: "Invite Members", onSelect: () => {} },
      { key: "manage", label: "Manage Team", onSelect: () => {} },
    ],
    key: "team",
    label: "Team",
  },
  { key: "sep-2", label: "", separator: true },
  {
    key: "logout",
    label: "Log Out",
    onSelect: () => {},
    shortcut: "\\u2318Q",
    variant: "destructive",
  },
];

function DropdownMenuDemo() {
  return (
    <div className="flex w-full items-center justify-center p-8">
      <DropdownMenu items={items}>
        <SmoothButton type="button" variant="outline">
          Open Menu
        </SmoothButton>
      </DropdownMenu>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DropdownMenuDemo />
    </div>
  );
}
`;export{e as default};