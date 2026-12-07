var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/logo-marquee-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials, made-up brands instead of real logos.

import {
  LogoMarquee,
  type LogoMarqueeItem,
} from "./logo-marquee";

const BRANDS: { id: string; name: string; d: string }[] = [
  { id: "northwind", name: "Northwind", d: "m12 1.6 12 20.8H0Z" },
  { id: "halcyon", name: "Halcyon", d: "M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm0 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z" },
  { id: "quarry", name: "Quarry", d: "M2 2h20v20H2Zm5 5v10h10V7Z" },
  { id: "lumen", name: "Lumen", d: "M12 0 15 9h9l-7.3 5.4L19.4 24 12 18.3 4.6 24l2.7-9.6L0 9h9Z" },
  { id: "parcel", name: "Parcel", d: "M12 0 24 6v12l-12 6L0 18V6Zm0 3.3L3 7.8v8.4l9 4.5 9-4.5V7.8Z" },
  { id: "framewise", name: "Framewise", d: "M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" },
];

const ITEMS: LogoMarqueeItem[] = BRANDS.map((brand) => ({
  id: brand.id,
  label: brand.name,
  mark: (
    <span className="flex items-center gap-2">
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d={brand.d} fillRule="evenodd" />
      </svg>
      {brand.name}
    </span>
  ),
}));

export default function Demo() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[440px]">
      <LogoMarquee items={ITEMS} label="Customers" />
    </div>
  );
}
`;export{e as default};