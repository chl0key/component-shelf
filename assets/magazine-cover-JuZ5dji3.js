var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/text/magazine-cover-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
import { ArrowRight } from "lucide-react";

export type MagazineCoverCardProps = Readonly<
  {
    badge?: string;
    issue?: string;
    category?: string;
    title?: string;
    subtitle?: string;
    author?: string;
    readTime?: string;
    image?: string;
    imageAlt?: string;
    arrowIcon?: ReactNode;
    onClick?: () => void;
  } & ComponentPropsWithoutRef<"button">
>;

// Production-ready Magazine Cover component — styled with Tailwind CSS.
export const MagazineCoverCard = forwardRef<
  HTMLButtonElement,
  MagazineCoverCardProps
>(
  (
    {
      className,
      badge = "Featured",
      issue = "Issue #24",
      category = "Design",
      title = "The Art of Minimal Interfaces",
      subtitle = "Minimal Interfaces",
      author = "Bidyut Kundu",
      readTime = "8 min read",
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      imageAlt = "Magazine cover",
      arrowIcon,
      onClick,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        data-slot="magazine-cover-card"
        onClick={onClick}
        className={cn(
          "group relative h-96 w-72 cursor-pointer overflow-hidden rounded-2xl shadow-lg",
          className,
        )}
        {...props}
      >
        {/* Cover image */}
        <img
          src={image}
          alt={imageAlt}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

        {/* Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-block rounded-full border border-white/20 bg-white/15 px-2.5 pt-1 pb-0.5 text-[10px] font-medium tracking-widest text-white uppercase backdrop-blur-md">
            {badge}
          </span>
        </div>

        <div className="absolute right-0 bottom-0 left-0 p-5">
          <p className="mb-2 font-mono text-[10px] tracking-[0.25em] text-white/60 uppercase">
            {issue} · {category}
          </p>

          <h3 className="mb-3 text-xl leading-tight font-light tracking-tight text-white">
            {title.split(" ").slice(0, -2).join(" ")}
            <br />
            <span className="font-semibold">{subtitle}</span>
          </h3>

          <div className="flex items-center justify-between">
            <p className="text-xs text-white/50">
              By {author} · {readTime}
            </p>

            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-neutral-900">
              {arrowIcon ?? <ArrowRight size={14} />}
            </div>
          </div>
        </div>
      </button>
    );
  },
);

MagazineCoverCard.displayName = "MagazineCoverCard";
`;export{e as default};