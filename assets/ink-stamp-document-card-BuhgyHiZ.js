var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/files/ink-stamp-document-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
import { FileText } from "lucide-react";

export type InkStampDocumentCardProps = Readonly<
  {
    title?: string;
    reference?: string;
    submittedBy?: string;
    submittedOn?: string;
    stampLabel?: string;
    status?: string;
  } & ComponentPropsWithoutRef<"div">
>;

export const InkStampDocumentCard = forwardRef<
  HTMLDivElement,
  InkStampDocumentCardProps
>(
  (
    {
      className,
      title = "Vendor Agreement",
      reference = "DOC-2026-118",
      submittedBy = "Northline Studio",
      submittedOn = "12 Jun 2026",
      stampLabel = "Approved",
      status = "Signed & filed",
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="ink-stamp-document-card"
        className={cn(
          "relative w-80 overflow-hidden rounded-xl border border-neutral-200 bg-[#fffef9] p-5 font-sans shadow-sm",
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
              {reference}
            </p>
            <h3 className="mt-2 text-base font-semibold text-neutral-900">
              {title}
            </h3>
          </div>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
            <FileText size={16} aria-hidden />
          </div>
        </div>

        <div className="mt-4 space-y-2 text-xs text-neutral-600">
          <p>
            <span className="text-neutral-400">Submitted by</span> ·{" "}
            {submittedBy}
          </p>
          <p>
            <span className="text-neutral-400">Date</span> · {submittedOn}
          </p>
        </div>

        <div className="mt-5 h-px bg-neutral-200" />

        <p className="mt-4 text-xs text-neutral-500">{status}</p>

        <div
          data-layer="ink-stamp"
          className="pointer-events-none absolute right-4 bottom-4 -rotate-12 rounded-md border-2 border-rose-500 px-3 py-1.5 text-center"
          aria-hidden
        >
          <p className="text-[10px] font-bold tracking-[0.28em] text-rose-600 uppercase">
            {stampLabel}
          </p>
        </div>
      </div>
    );
  },
);

InkStampDocumentCard.displayName = "InkStampDocumentCard";
`;export{e as default};