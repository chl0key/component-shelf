var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/profile/editorial-staff-profile-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, sample photos load from the MIT repo on raw.githubusercontent.com.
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

export type EditorialStaffProfileCardProps = Readonly<
  {
    index?: string;
    name?: string;
    role?: string;
    bio?: string;
    image?: string;
    imageAlt?: string;
  } & ComponentPropsWithoutRef<"article">
>;

// Editorial staff index — numbered roster row, not another centered avatar card.
export const EditorialStaffProfileCard = forwardRef<
  HTMLElement,
  EditorialStaffProfileCardProps
>(
  (
    {
      className,
      index = "01",
      name = "Bidyut Kundu",
      role = "Design editor",
      bio = "Typography, print systems, and the occasional long-form essay on slow tools.",
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
      imageAlt,
      ...props
    },
    ref,
  ) => {
    const alt = imageAlt ?? name;

    return (
      <article
        ref={ref}
        data-slot="editorial-staff-profile-card"
        className={cn(
          "flex w-72 gap-4 border-l-2 border-neutral-900 bg-white py-4 pr-4 pl-5 font-sans",
          className,
        )}
        {...props}
      >
        <p
          aria-hidden
          className="w-8 shrink-0 pt-0.5 font-mono text-[11px] leading-none text-neutral-400"
        >
          {index}
        </p>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-serif text-2xl leading-none tracking-tight text-neutral-950">
                {name}
              </h3>
              <p className="mt-2 text-[10px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                {role}
              </p>
            </div>

            <div className="size-14 shrink-0 overflow-hidden border border-neutral-200 bg-neutral-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={alt} className="size-full object-cover" />
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-neutral-600">{bio}</p>
        </div>
      </article>
    );
  },
);

EditorialStaffProfileCard.displayName = "EditorialStaffProfileCard";
`;export{e as default};