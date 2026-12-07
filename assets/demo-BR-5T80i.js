var e=`import RichPopover from "./smooth-rich-popover";

const PREVIEW = \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="288" height="180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fce7f3"/><stop offset="1" stop-color="#e0e7ff"/></linearGradient></defs><rect width="288" height="180" fill="url(#g)"/><rect x="24" y="28" width="120" height="14" rx="7" fill="#1f2937" fill-opacity="0.8"/><rect x="24" y="54" width="200" height="8" rx="4" fill="#1f2937" fill-opacity="0.25"/><rect x="24" y="70" width="160" height="8" rx="4" fill="#1f2937" fill-opacity="0.25"/><rect x="24" y="108" width="72" height="26" rx="13" fill="#ec4899"/></svg>\`)}\`;

export default function Demo() {
  return (
    <div className="smooth-scope flex h-64 w-full justify-center pt-4">
      <RichPopover
        description="Animated React components built with Motion and Tailwind."
        href="https://smoothui.dev"
        preview={<img alt="Mock homepage preview" height={180} src={PREVIEW} width={288} />}
        side="bottom"
        title="SmoothUI"
        trigger={
          <button
            className="smooth-focus-ring smooth-state-transition h-fit cursor-pointer rounded-lg border border-border px-3 py-2 text-sm text-foreground outline-none hover:bg-muted"
            type="button"
          >
            smoothui.dev
          </button>
        }
      />
    </div>
  );
}
`;export{e as default};