var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/contact/copy-email.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, site email default replaced with hello@example.com.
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

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type CopyEmailProps = Readonly<{
  email?: string;
  className?: string;
  /** Visible label. Defaults to the email address. */
  children?: string;
}>;

/**
 * Copies the maintainer email on click — no mailto / mailbox popup.
 * Hover shows “Click to copy”; after click shows “Copied”.
 */
export function CopyEmail({
  email = "hello@example.com",
  className,
  children,
}: CopyEmailProps) {
  const tipId = useId();
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }

    setCopied(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), 1600);
  }, [email]);

  const showTip = hovered || copied;
  const tipLabel = copied ? "Copied" : "Click to copy";

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copy}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-describedby={showTip ? tipId : undefined}
        aria-label={copied ? \`Copied \${email}\` : \`Copy \${email}\`}
        className={cn(
          "cursor-pointer font-medium text-foreground underline decoration-neutral-300 underline-offset-2 transition-colors hover:decoration-neutral-500",
          className,
        )}
      >
        {children ?? "Email"}
      </button>

      <span
        id={tipId}
        role="tooltip"
        className={cn(
          "ease-smooth pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 rounded-md bg-neutral-900 px-2 py-1 font-sans text-[11px] font-medium whitespace-nowrap text-white shadow-sm transition-[opacity,transform] duration-150",
          showTip
            ? "translate-y-0 opacity-100"
            : "translate-y-0.5 opacity-0 motion-reduce:translate-y-0",
        )}
      >
        {tipLabel}
        <span
          aria-hidden
          className="absolute top-full left-1/2 -mt-px -translate-x-1/2 border-4 border-transparent border-t-neutral-900"
        />
      </span>
    </span>
  );
}
`;export{e as default};