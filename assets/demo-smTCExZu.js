var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/avatar.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Avatar, { AvatarGroup } from "./smooth-avatar";
import { getAvatarUrl, somePeople } from "../smooth-lib/smoothui-data/index";

const PEOPLE = somePeople(5);
const [ada, grace, linus, margaret, alan] = PEOPLE;

const FeaturesDemo = () => (
  <div className="flex items-center justify-center gap-4 p-8">
    <Avatar
      alt={ada.name}
      fallback={ada.initials}
      size="sm"
      src={getAvatarUrl(ada.avatar, 24)}
    />
    <Avatar
      alt={grace.name}
      fallback={grace.initials}
      size="md"
      src={getAvatarUrl(grace.avatar, 32)}
    />
    <Avatar
      alt={linus.name}
      fallback={linus.initials}
      size="lg"
      src={getAvatarUrl(linus.avatar, 40)}
    />
  </div>
);

const GroupDemo = () => (
  <div className="flex items-center justify-center p-8">
    <AvatarGroup aria-label="Project members" max={3}>
      <Avatar
        alt={ada.name}
        fallback={ada.initials}
        src={getAvatarUrl(ada.avatar, 32)}
      />
      <Avatar
        alt={grace.name}
        fallback={grace.initials}
        src={getAvatarUrl(grace.avatar, 32)}
      />
      <Avatar
        alt={linus.name}
        fallback={linus.initials}
        src={getAvatarUrl(linus.avatar, 32)}
      />
      <Avatar
        alt={margaret.name}
        fallback={margaret.initials}
        src={getAvatarUrl(margaret.avatar, 32)}
      />
      <Avatar
        alt={alan.name}
        fallback={alan.initials}
        src={getAvatarUrl(alan.avatar, 32)}
      />
    </AvatarGroup>
  </div>
);

const StatusDemo = () => (
  <div className="flex items-center justify-center gap-4 p-8">
    <Avatar
      alt={ada.name}
      fallback={ada.initials}
      size="lg"
      src={getAvatarUrl(ada.avatar, 40)}
      status="online"
    />
    <Avatar
      alt={grace.name}
      fallback={grace.initials}
      size="lg"
      src={getAvatarUrl(grace.avatar, 40)}
      status="away"
    />
    <Avatar
      alt={linus.name}
      fallback={linus.initials}
      size="lg"
      src={getAvatarUrl(linus.avatar, 40)}
      status="busy"
    />
    <Avatar
      alt={margaret.name}
      fallback={margaret.initials}
      size="lg"
      src={getAvatarUrl(margaret.avatar, 40)}
      status="offline"
    />
  </div>
);

export const demoScenes = {
  Features: FeaturesDemo,
  Group: GroupDemo,
  Status: StatusDemo,
};

function AvatarDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <AvatarDemo />
    </div>
  );
}
`;export{e as default};