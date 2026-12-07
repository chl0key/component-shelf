var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/loaders/spin-loader.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import type { LucideIcon } from "lucide-react";
import { Loader } from "lucide-react";

import { cn } from "@/lib/utils";

export type SpinLoaderSize = "sm" | "md" | "lg";

export type SpinLoaderProps = Readonly<{
  size?: SpinLoaderSize;
  icon?: LucideIcon;
  label?: string;
  className?: string;
  iconClassName?: string;
}>;

const SIZE: Record<SpinLoaderSize, number> = {
  sm: 18,
  md: 24,
  lg: 32,
};

export function SpinLoader({
  size = "md",
  icon: Icon = Loader,
  label = "Loading",
  className,
  iconClassName,
}: SpinLoaderProps) {
  const iconSize = SIZE[size];

  return (
    <div
      data-slot="spin-loader"
      data-size={size}
      className={cn("inline-flex items-center justify-center", className)}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <Icon
        size={iconSize}
        strokeWidth={2}
        className={cn(
          "animate-spin text-foreground motion-reduce:animate-none",
          iconClassName,
        )}
        aria-hidden
      />
    </div>
  );
}
`;export{e as default};