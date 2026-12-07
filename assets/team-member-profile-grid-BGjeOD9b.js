var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/profile/team-member-profile-grid.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/link swapped for a, sample photos load from the MIT repo on raw.githubusercontent.com.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { forwardRef, type ComponentPropsWithoutRef } from "react";


import { cn } from "@/lib/utils";

export type TeamMemberProfile = Readonly<{
  id?: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt?: string;
  profileHref?: string;
}>;

export type TeamMemberProfileGridProps = Readonly<
  {
    title?: string;
    subtitle?: string;
    members?: readonly TeamMemberProfile[];
    profileLabel?: string;
  } & ComponentPropsWithoutRef<"section">
>;

const DEFAULT_MEMBERS: readonly TeamMemberProfile[] = [
  {
    id: "bidyut-kundu",
    name: "Bidyut Kundu",
    role: "Founder & engineer",
    bio: "Building open-source UI for developers who care about craft, speed, and copy-paste simplicity.",
    image: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
    profileHref: "#",
  },
  {
    id: "team-placeholder-1",
    name: "Team member",
    role: "Role",
    bio: "Add your next hire here when the team grows.",
    image: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
    profileHref: "#",
  },
  {
    id: "team-placeholder-2",
    name: "Team member",
    role: "Role",
    bio: "Swap this placeholder with a real profile.",
    image: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
    profileHref: "#",
  },
];

function MemberProfileLink({
  href,
  label,
  className,
}: Readonly<{
  href: string;
  label: string;
  className?: string;
}>) {
  const linkClassName = cn(
    "text-xs font-medium text-neutral-900 underline-offset-4 transition-colors hover:underline",
    className,
  );

  if (!href || href === "#") {
    return (
      <button type="button" className={linkClassName}>
        {label}
      </button>
    );
  }

  return (
    <a href={href} className={linkClassName}>
      {label}
    </a>
  );
}

// Team member profile grid — equal-height cards with compact portraits for about pages.
export const TeamMemberProfileGrid = forwardRef<
  HTMLElement,
  TeamMemberProfileGridProps
>(
  (
    {
      className,
      title = "The team",
      subtitle = "People behind the product",
      members = DEFAULT_MEMBERS,
      profileLabel = "View profile",
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      data-slot="team-member-profile-grid"
      className={cn("w-full max-w-4xl font-sans", className)}
      {...props}
    >
      <header className="mb-8 border-b border-neutral-200 pb-4">
        <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
          {subtitle}
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-none tracking-tight text-neutral-950">
          {title}
        </h2>
      </header>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {members.map((member, index) => {
          const alt = member.imageAlt ?? member.name;
          const key = member.id ?? \`\${member.name}-\${index}\`;

          return (
            <li key={key} className="min-w-0">
              <article className="flex h-full flex-col border border-neutral-200 bg-white p-5">
                <div className="size-16 shrink-0 overflow-hidden border border-neutral-200 bg-neutral-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={alt}
                    className="size-full object-cover"
                  />
                </div>

                <h3 className="mt-4 font-serif text-xl leading-none tracking-tight text-neutral-950">
                  {member.name}
                </h3>
                <p className="mt-2 text-[10px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                  {member.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                  {member.bio}
                </p>

                {member.profileHref ? (
                  <div className="mt-auto border-t border-neutral-100 pt-4">
                    <MemberProfileLink
                      href={member.profileHref}
                      label={profileLabel}
                    />
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  ),
);

TeamMemberProfileGrid.displayName = "TeamMemberProfileGrid";
`;export{e as default};