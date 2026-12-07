var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/animated-avatar-group.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AnimatedAvatarGroup from "./smooth-animated-avatar-group";
import { somePeople } from "../smooth-lib/smoothui-data/people";

const avatars = somePeople(8).map((person) => ({
  alt: person.name,
  src: \`\${person.avatar}?tr=w-150,h-150,f-auto\`,
}));

const AnimatedAvatarGroupDemo = () => (
  <div className="flex min-h-[300px] flex-col items-center justify-center gap-12">
    <AnimatedAvatarGroup avatars={avatars} />
    <AnimatedAvatarGroup avatars={avatars} maxVisible={6} size={48} />
  </div>
);

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <AnimatedAvatarGroupDemo />
    </div>
  );
}
`;export{e as default};