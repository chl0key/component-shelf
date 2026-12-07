var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/apple-invites.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: based on the upstream docs example; imports point at files on this shelf.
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

import AppleInvites, {
  type Event,
} from "./smooth-apple-invites";
import { useReducedMotion } from "motion/react";
import { somePeople } from "../smooth-lib/smoothui-data/people";
import { sceneById } from "../smooth-lib/smoothui-data/scenes";

// Shelf note: the event fixtures come from SmoothUI's shared demo-fixtures file, inlined here.
const src = (id: string, tr: string) => \`\${sceneById(id)?.src}?tr=\${tr},f-auto\`;

interface InviteFixture {
  badge: string;
  id: number;
  location: string;
  scene: string;
  subtitle: string;
  title: string;
}

const INVITES: InviteFixture[] = [
  {
    badge: "Hosting",
    id: 1,
    location: "Seafront Studio",
    scene: "sunrise-yoga",
    subtitle: "Sat, June 14 · 6:00 AM",
    title: "Sunrise Yoga",
  },
  {
    badge: "Going",
    id: 2,
    location: "Rue Léon",
    // An 8pm supper, so warm light rather than a night mountain range.
    scene: "supper-club",
    subtitle: "Fri, June 20 · 8:00 PM",
    title: "Supper Club",
  },
  {
    badge: "Going",
    id: 3,
    location: "Praia do Amado",
    scene: "dawn-patrol",
    subtitle: "Sun, June 22 · 7:30 AM",
    title: "Dawn Patrol",
  },
  {
    badge: "Interested",
    id: 4,
    location: "Garden Cinema",
    // A 9pm screening under the sky.
    scene: "open-air-cinema",
    subtitle: "Thu, June 26 · 9:00 PM",
    title: "Open-Air Cinema",
  },
];

/** One host per event, so the same face hosts the same event in both demos. */
const INVITE_HOSTS = somePeople(INVITES.length, 30);

const inviteImage = (scene: string, width: number, height: number) =>
  src(scene, \`w-\${width},h-\${height}\`);

const AVATAR_SIZE = 72;

const demoEvents: Event[] = INVITES.map((invite, index) => ({
  badge: invite.badge,
  id: invite.id,
  image: inviteImage(invite.scene, 640, 900),
  location: invite.location,
  participants: [
    {
      avatar: \`\${INVITE_HOSTS[index].avatar}?tr=w-\${AVATAR_SIZE},h-\${AVATAR_SIZE},f-auto\`,
    },
  ],
  subtitle: invite.subtitle,
  title: invite.title,
}));

function Example() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-80 w-full items-center justify-center">
      <AppleInvites
        activeIndex={reduceMotion ? 0 : undefined}
        cardWidth={{ base: 132, lg: 200, md: 180, sm: 152 }}
        events={demoEvents}
        interval={1900}
      />
    </div>
  );
}

export default Example;
`;export{e as default};