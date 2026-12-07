var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/widgets/blob-profile.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/image swapped for img, generic default name and an inline SVG placeholder avatar, card colours moved to theme tokens.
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
import { Check } from "lucide-react";

// Soft gradient placeholder so the card renders without a bundled photo.
const DEFAULT_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9a8d4"/><stop offset="1" stop-color="#818cf8"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/><circle cx="48" cy="40" r="16" fill="#fff" fill-opacity=".85"/><path d="M18 92c4-18 16-28 30-28s26 10 30 28z" fill="#fff" fill-opacity=".85"/></svg>',
  );

// Blob-shaped profile card with verified badge — swap name, handle, and image via props.
export type BlobProfileCardProps = Readonly<
  {
    // Display name on the profile card.
    name?: string;
    // Social handle shown below the name.
    handle?: string;
    // Profile image URL.
    image?: string;
  } & ComponentPropsWithoutRef<"div">
>;

export const BlobProfileCard = forwardRef<HTMLDivElement, BlobProfileCardProps>(
  (
    {
      className,
      name = "Ada Park",
      handle = "@ada.park",
      image = DEFAULT_AVATAR,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="blob-profile-card"
      className={cn(
        "flex h-44 w-44 flex-col items-center justify-center rounded-3xl border border-border bg-background p-4 font-sans shadow-lg",
        className,
      )}
      {...props}
    >
      <div
        className="relative mb-3 h-24 w-24 overflow-hidden"
        style={{
          borderRadius: "60% 40% 55% 45% / 55% 45% 55% 45%",
        }}
      >
        <img
          src={image}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <p className="flex items-center gap-1 text-sm font-bold text-foreground">
        {name}
        <Check size={12} className="text-[#D9F26D]" aria-hidden />
      </p>
      <p className="text-[11px] text-muted-foreground">{handle}</p>
    </div>
  ),
);

BlobProfileCard.displayName = "BlobProfileCard";
`;export{e as default};