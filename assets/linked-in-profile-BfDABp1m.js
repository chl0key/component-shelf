var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/socials/linked-in-profile-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/image swapped for img, sample photos load from the MIT repo on raw.githubusercontent.com.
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

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export type LinkedInProfileCardProps = Readonly<
  {
    name?: string;
    headline?: string;
    location?: string;
    connections?: string | number;
    bio?: string;
    posts?: string | number;
    experience?: string;
    coverImage?: string;
    avatar?: string;
    coverImageAlt?: string;
    avatarAlt?: string;
    connectLabel?: string;
    messageLabel?: string;
    connectButton?: ReactNode;
    messageButton?: ReactNode;
    onConnect?: () => void;
    onMessage?: () => void;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Linked In Profile component — styled with Tailwind CSS.
export const LinkedInProfileCard = forwardRef<
  HTMLDivElement,
  LinkedInProfileCardProps
>(
  (
    {
      className,
      name = "Bidyut Kundu",
      headline = "Software Developer at OpenSourceUI",
      location = "West Bengal, India",
      connections = "500+",
      bio = "Passionate about open-source, minimal UI, and developer tools.",
      posts = 42,
      experience = "2.5yr",
      coverImage = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp",
      avatar = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
      coverImageAlt = "LinkedIn cover image",
      avatarAlt = "Profile avatar",
      connectLabel = "Connect",
      messageLabel = "Message",
      connectButton,
      messageButton,
      onConnect,
      onMessage,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="linkedin-profile-card"
        className={cn(
          "w-72 overflow-hidden rounded-xl border border-neutral-100 bg-white font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        {/* Cover */}
        <div className="relative h-20">
          <img
            src={coverImage}
            alt={coverImageAlt}
            className="object-cover"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />

          {/* Avatar */}
          <div className="absolute -bottom-8 left-4 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-neutral-800 shadow">
            <img
              src={avatar}
              alt={avatarAlt}
              width={28}
              height={28}
              className="w-7"
            />
          </div>
        </div>

        <div className="px-4 pt-10 pb-4">
          {/* Name */}
          <h4 title={name} className="mt-2 font-bold text-neutral-900">
            {name}
          </h4>

          {/* Headline */}
          <p title={headline} className="text-xs text-neutral-600">
            {headline}
          </p>

          {/* Location + connections */}
          <p className="mt-0.5 text-xs text-neutral-400">
            {location} · {connections} connections
          </p>

          {/* Bio */}
          <p
            title={bio}
            className="mt-2 text-xs leading-relaxed text-neutral-600"
          >
            {bio}
          </p>

          <div className="mt-3 flex gap-2">
            {connectButton ?? (
              <button
                type="button"
                aria-label={\`Connect with \${name}\`}
                onClick={onConnect}
                className="flex-1 cursor-pointer rounded-full bg-neutral-800 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-black"
              >
                {connectLabel}
              </button>
            )}

            {messageButton ?? (
              <button
                type="button"
                aria-label={\`Message \${name}\`}
                onClick={onMessage}
                className="flex-1 cursor-pointer rounded-full border border-neutral-200 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-50"
              >
                {messageLabel}
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-around border-t border-neutral-100 px-4 py-3 text-center">
          <div>
            <p className="text-sm font-bold text-neutral-900">{posts}</p>
            <p className="text-[10px] tracking-wide text-neutral-400 uppercase">
              Posts
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-neutral-900">{connections}</p>
            <p className="text-[10px] tracking-wide text-neutral-400 uppercase">
              Connections
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-neutral-900">{experience}</p>
            <p className="text-[10px] tracking-wide text-neutral-400 uppercase">
              Experience
            </p>
          </div>
        </div>
      </div>
    );
  },
);

LinkedInProfileCard.displayName = "LinkedInProfileCard";
`;export{e as default};