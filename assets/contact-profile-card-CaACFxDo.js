var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/profile/contact-profile-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/link swapped for a plain anchor, the author's personal details in the defaults replaced with generic ones.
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

type ContactField = Readonly<{
  label: string;
  value: string;
  href?: string;
}>;

export type ContactProfileCardProps = Readonly<
  {
    name?: string;
    title?: string;
    email?: string;
    phone?: string;
    location?: string;
    website?: string;
    websiteHref?: string;
    catalogRef?: string;
  } & ComponentPropsWithoutRef<"article">
>;

function ContactFieldRow({ label, value, href }: ContactField) {
  const valueClassName =
    "text-right text-sm text-neutral-800 transition-colors group-hover:text-neutral-950";

  return (
    <div className="group grid grid-cols-[5.5rem_1fr] items-baseline gap-3 py-1.5">
      <span className="font-mono text-[9px] tracking-[0.18em] text-neutral-400 uppercase">
        {label}
      </span>
      {href && href !== "#" ? (
        <a href={href} className={cn(valueClassName, "hover:underline")}>
          {value}
        </a>
      ) : (
        <span className={valueClassName}>{value}</span>
      )}
    </div>
  );
}

// Contact profile — museum placard directory entry, typography only.
export const ContactProfileCard = forwardRef<
  HTMLElement,
  ContactProfileCardProps
>(
  (
    {
      className,
      name = "Ada Park",
      title = "Product engineer",
      email = "ada@example.com",
      phone = "+91 98765 43210",
      location = "Kolkata, India",
      website = "example.com",
      websiteHref = "https://example.com",
      catalogRef = "DIR · CONTACT",
      ...props
    },
    ref,
  ) => (
    <article
      ref={ref}
      data-slot="contact-profile-card"
      className={cn(
        "w-80 rounded-sm border border-neutral-200 bg-[#faf8f5] px-5 py-4 font-sans shadow-sm",
        className,
      )}
      {...props}
    >
      <p className="font-mono text-[9px] tracking-[0.22em] text-neutral-400 uppercase">
        {catalogRef}
      </p>

      <h3 className="mt-3 font-serif text-xl leading-snug text-neutral-900">
        {name}
      </h3>
      <p className="mt-1 text-xs text-neutral-500">{title}</p>

      <div className="mt-4 space-y-0.5 border-t border-neutral-200 pt-3">
        <ContactFieldRow label="Email" value={email} href={\`mailto:\${email}\`} />
        <ContactFieldRow
          label="Phone"
          value={phone}
          href={\`tel:\${phone.replace(/\\s/g, "")}\`}
        />
        <ContactFieldRow label="Location" value={location} />
        <ContactFieldRow label="Web" value={website} href={websiteHref} />
      </div>
    </article>
  ),
);

ContactProfileCard.displayName = "ContactProfileCard";
`;export{e as default};