var e=`import { useRef, useState } from "react";
import PeelableSticker from "./smooth-peelable-sticker";

const PHOTO = \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f97316"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs><rect width="144" height="144" fill="url(#g)"/><circle cx="100" cy="46" r="20" fill="white" fill-opacity="0.5"/></svg>\`)}\`;

export default function Demo() {
  const bounds = useRef<HTMLDivElement>(null);
  const [reset, setReset] = useState(0);
  return (
    <div className="smooth-scope flex w-[340px] flex-col items-center gap-3">
      <div className="relative grid h-56 w-full place-items-center rounded-xl border border-dashed border-border" ref={bounds}>
        <PeelableSticker
          back={<div className="grid size-full place-items-center bg-[var(--color-card,var(--background))] p-3 text-sm font-medium text-foreground">Sunset</div>}
          backClassName="size-full rounded-sm"
          boundsRef={bounds}
          key={reset}
          label="Turn the photo over"
          tearable
        >
          <div className="relative h-32 w-32 rounded-sm bg-white p-1.5 pb-5 shadow-sm">
            <img alt="Sunset gradient" className="size-full select-none object-cover" draggable={false} src={PHOTO} />
          </div>
        </PeelableSticker>
      </div>
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => setReset((n) => n + 1)} type="button">
        Reset
      </button>
    </div>
  );
}
`;export{e as default};