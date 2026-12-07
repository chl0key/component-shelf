var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/socials/twitter-profile-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { MapPin, Globe } from "lucide-react";

export type TwitterProfileCardProps = Readonly<
  {
    name?: string;
    username?: string;
    bio?: string;
    location?: string;
    website?: string;
    following?: string | number;
    followers?: string | number;
    coverImage?: string;
    avatar?: string;
    coverImageAlt?: string;
    avatarAlt?: string;
    followLabel?: string;
    locationIcon?: ReactNode;
    websiteIcon?: ReactNode;
    followButton?: ReactNode;
    onFollow?: () => void;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Twitter Profile component — styled with Tailwind CSS.
export const TwitterProfileCard = forwardRef<
  HTMLDivElement,
  TwitterProfileCardProps
>(
  (
    {
      className,
      name = "Bidyut Kundu",
      username = "@bidyutkundu",
      bio = "Building things on the web · Minimalism enthusiast · Open-source",
      location = "West Bengal",
      website = "opensourceui.in",
      following = 320,
      followers = "1.2K",
      coverImage = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      avatar = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
      coverImageAlt = "Profile cover image",
      avatarAlt = "Profile avatar",
      followLabel = "Follow",
      locationIcon,
      websiteIcon,
      followButton,
      onFollow,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="twitter-profile-card"
        className={cn(
          "w-72 overflow-hidden rounded-2xl border border-neutral-100 bg-white font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        {/* Cover image */}
        <div data-slot="twitter-profile-card-cover" className="relative h-24">
          <img
            src={coverImage}
            alt={coverImageAlt}
            className="object-cover"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />

          {/* Profile avatar */}
          <div className="absolute -bottom-8 left-5 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-neutral-800">
            <img
              src={avatar}
              alt={avatarAlt}
              width={28}
              height={28}
              className="w-7"
            />
          </div>
        </div>

        <div
          data-slot="twitter-profile-card-content"
          className="px-5 pt-12 pb-5"
        >
          <div className="flex items-start justify-between">
            <div>
              <p
                title={name}
                className="text-lg leading-none font-semibold text-neutral-900"
              >
                {name}
              </p>

              <p title={username} className="mt-1 text-sm text-neutral-400">
                {username}
              </p>
            </div>

            {followButton ?? (
              <button
                type="button"
                aria-label={\`Follow \${name}\`}
                onClick={onFollow}
                className="cursor-pointer rounded-full bg-neutral-800 px-3 pt-1 pb-0.5 text-[10px] font-medium text-white transition-colors hover:bg-black"
              >
                {followLabel}
              </button>
            )}
          </div>

          {/* Bio */}
          <p
            data-slot="twitter-profile-card-bio"
            title={bio}
            className="mt-4 text-sm leading-relaxed text-neutral-700"
          >
            {bio}
          </p>

          {/* Profile details */}
          <div
            data-slot="twitter-profile-card-details"
            className="mt-4 flex flex-wrap gap-4 text-sm text-neutral-500"
          >
            <span className="flex items-center gap-1">
              {locationIcon ?? <MapPin size={13} />}
              {location}
            </span>

            <span className="flex items-center gap-1">
              {websiteIcon ?? <Globe size={13} />}
              {website}
            </span>
          </div>

          {/* Stats */}
          <div
            data-slot="twitter-profile-card-stats"
            className="mt-4 flex gap-5 text-sm text-neutral-500"
          >
            <span>
              <b className="text-neutral-900">
                {typeof following === "number"
                  ? following.toLocaleString()
                  : following}
              </b>{" "}
              Following
            </span>

            <span>
              <b className="text-neutral-900">
                {typeof followers === "number"
                  ? followers.toLocaleString()
                  : followers}
              </b>{" "}
              Followers
            </span>
          </div>
        </div>
      </div>
    );
  },
);

TwitterProfileCard.displayName = "TwitterProfileCard";
`;export{e as default};