var e=`import InfiniteSlider from "./smooth-infinite-slider";

const STUDIOS = [
  { facet: "m18 11 3 0v9h-3z", mark: "M3 5h18v3H3zm0 6h13v3H3zm0 6h8v3H3z", name: "Fieldwork" },
  { facet: "m14 9 3-3 5 12h-4z", mark: "m3 18 7-12 7 12h-4l-3-5-3 5z", name: "Northline" },
  { facet: "M13 13h7v7h-7z", mark: "M4 4h7v16H4zm9 0h7v7h-7z", name: "Monograph" },
  { facet: "M16 19a7 7 0 1 0-7-7h7z", mark: "M8 5a7 7 0 1 0 7 7H8z", name: "Tandem" },
  { facet: "m3 18 4-4 4 4-4 4z", mark: "M3 3h7v7H3zm11 0h7v7h-7zm0 11h7v7h-7z", name: "Offgrid" },
];

export default function Demo() {
  return (
    <div className="smooth-scope w-[360px]">
      <InfiniteSlider className="mask-x-from-80%" gap={32} speed={64} speedOnHover={0}>
        {STUDIOS.map(({ name, mark, facet }) => (
          <div className="flex h-16 shrink-0 items-center gap-2.5 whitespace-nowrap text-foreground" key={name}>
            <svg aria-hidden="true" className="size-8" viewBox="0 0 24 24">
              <path className="fill-current" d={mark} fillRule="evenodd" />
              <path className="fill-current opacity-45" d={facet} />
            </svg>
            <span className="text-xl font-semibold tracking-tight">{name}</span>
          </div>
        ))}
      </InfiniteSlider>
    </div>
  );
}
`;export{e as default};