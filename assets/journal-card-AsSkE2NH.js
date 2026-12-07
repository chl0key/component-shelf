var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/text/journal-writing-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import {
  forwardRef,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

import { cn } from "@/lib/utils";
import { Signature } from "lucide-react";

export type JournalWritingCardProps = Readonly<
  {
    title?: string;
    date?: string;
    placeholder?: string;
    defaultText?: string;
    onChange?: (text: string) => void;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Journal Writing component — styled with Tailwind CSS.
export const JournalWritingCard = forwardRef<
  HTMLDivElement,
  JournalWritingCardProps
>(
  (
    {
      className,
      title = "Morning pages",
      date = "Saturday, Jun 6",
      placeholder = "Write freely. No edits, no judgment…",
      defaultText = "",
      onChange,
      ...props
    },
    ref,
  ) => {
    const [text, setText] = useState(defaultText);
    const [saveState, setSaveState] = useState<"saved" | "saving">("saved");
    const words = text.trim() ? text.trim().split(/\\s+/).length : 0;

    useEffect(() => {
      if (!text) {
        setSaveState("saved");
        return;
      }

      setSaveState("saving");
      const timer = globalThis.setTimeout(() => setSaveState("saved"), 900);
      return () => globalThis.clearTimeout(timer);
    }, [text]);

    return (
      <div
        ref={ref}
        data-slot="journal-writing-card"
        className={cn(
          "w-72 overflow-hidden rounded-2xl border border-border bg-background font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border bg-[#f6f2eb] px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm leading-tight font-semibold text-foreground">
              {title}
            </p>
            <p className="mt-0.5 text-[10px] leading-none text-foreground">
              {date}
            </p>
          </div>
          <Signature size={14} className="mt-0.5 shrink-0 text-foreground" />
        </div>

        <div
          className="relative min-h-50 bg-background"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 27px, #f0f0f0 27px, #f0f0f0 28px)",
            backgroundPosition: "0 12px",
          }}
        >
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onChange?.(e.target.value);
            }}
            placeholder={placeholder}
            aria-label="Journal entry"
            data-slot="journal-writing-card-input"
            className="relative z-10 h-50 w-full resize-none scrollbar-none bg-transparent px-4 pt-3 pb-2 font-serif text-[14px] leading-7 text-foreground outline-none [-ms-overflow-style:none] placeholder:text-muted-foreground [&::-webkit-scrollbar]:hidden"
          />
          <div className="absolute top-0 left-3 h-full w-px bg-rose-200/80" />
        </div>

        <div className="flex h-9 items-center justify-between border-t border-border px-4">
          <span className="text-[10px] leading-none text-muted-foreground">
            {\`\${words} words\`}
          </span>
          <div
            className="flex h-4 items-center justify-end gap-1.5"
            role="status"
            aria-live="polite"
            aria-label={saveState === "saving" ? "Saving" : "Saved"}
          >
            {saveState === "saving" && (
              <span className="text-[10px] leading-none text-muted-foreground">
                Saving…
              </span>
            )}
            <span className="relative inline-flex h-2 w-2 shrink-0">
              {saveState === "saving" ? (
                <>
                  <span className="absolute inset-0 animate-ping rounded-full bg-amber-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                </>
              ) : (
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              )}
            </span>
          </div>
        </div>
      </div>
    );
  },
);

JournalWritingCard.displayName = "JournalWritingCard";
`;export{e as default};