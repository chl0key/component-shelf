var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/text/drop-cap-editorial-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils.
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
import { Quote } from "lucide-react";

export type DropCapEditorialCardProps = Readonly<
  {
    dropCap?: string;
    body?: string;
    author?: string;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Drop Cap Editorial component — styled with Tailwind CSS.
export const DropCapEditorialCard = forwardRef<
  HTMLDivElement,
  DropCapEditorialCardProps
>(
  (
    {
      className,
      dropCap = "D",
      body = "Design systems thrive when typography, spacing, and imagery share one visual language. Every card should feel intentional.",
      author = "Editorial team",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="drop-cap-editorial-card"
      className={cn(
        "w-64 border border-neutral-100 bg-white p-5 font-sans",
        className,
      )}
      {...props}
    >
      <Quote size={20} className="mb-3 text-neutral-300" />
      <p className="text-sm leading-relaxed text-neutral-700">
        <span className="float-left mt-0.5 mr-2 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 font-serif text-2xl font-light text-white">
          {dropCap}
        </span>
        {body}
      </p>
      <p className="mt-4 text-[11px] font-semibold tracking-wide text-neutral-400 uppercase">
        {author}
      </p>
    </div>
  ),
);

DropCapEditorialCard.displayName = "DropCapEditorialCard";
`;export{e as default};