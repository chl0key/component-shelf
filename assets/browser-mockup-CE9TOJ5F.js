var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/mockups/browser-mockup-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, default URL changed to example.com, added a token-based "system" theme as the default.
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

const browserThemes = {
  // Follows the page's shadcn tokens, so it reads in light and dark.
  system: {
    shell: "border-border",
    chrome: "border-border bg-muted",
    urlBar: "bg-background",
    urlText: "text-muted-foreground",
    content: "bg-background",
  },
  light: {
    shell: "border-neutral-200",
    chrome: "border-neutral-200 bg-neutral-50",
    urlBar: "bg-white",
    urlText: "text-neutral-400",
    content: "bg-white",
  },
  dark: {
    shell: "border-neutral-700",
    chrome: "border-neutral-700 bg-neutral-800",
    urlBar: "bg-neutral-900",
    urlText: "text-neutral-500",
    content: "bg-neutral-950",
  },
  transparent: {
    shell: "border-neutral-300/50",
    chrome: "border-neutral-300/50 bg-white/40 backdrop-blur-sm",
    urlBar: "bg-white/20",
    urlText: "text-neutral-800",
    content: "bg-transparent",
  },
} as const;

type BrowserTheme = keyof typeof browserThemes;

type BrowserMockupCardProps = Readonly<
  ComponentPropsWithoutRef<"div"> & {
    theme?: BrowserTheme;
    url?: string;
    children?: ReactNode;
  }
>;

export const BrowserMockupCard = forwardRef<
  HTMLDivElement,
  BrowserMockupCardProps
>(
  (
    {
      className,
      children,
      theme = "system",
      url = "https://example.com",
      ...props
    },
    ref,
  ) => {
    const styles = browserThemes[theme];

    return (
      <div
        ref={ref}
        data-slot="browser-mockup-card"
        data-theme={theme}
        className={cn(
          "w-full max-w-full min-w-0 overflow-hidden rounded-xl border font-sans select-none",
          styles.shell,
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            "flex items-center gap-2 rounded-t-[calc(0.75rem-1px)] border-b px-3 py-1.5",
            styles.chrome,
          )}
        >
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-red-400" />
            <div className="h-2 w-2 rounded-full bg-amber-400" />
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div
            className={cn(
              "flex h-5 flex-1 items-center rounded-md px-2",
              styles.urlBar,
            )}
          >
            <span
              className={cn("truncate font-mono text-[7px]", styles.urlText)}
            >
              {url}
            </span>
          </div>
        </div>

        <div
          className={cn(
            "relative h-96 w-full overflow-hidden rounded-b-[calc(0.75rem-1px)]",
            styles.content,
          )}
        >
          <div className="relative size-full">{children}</div>
        </div>
      </div>
    );
  },
);

BrowserMockupCard.displayName = "BrowserMockupCard";
`;export{e as default};