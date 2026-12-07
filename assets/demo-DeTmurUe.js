var e=`import SvgClipMask from "./smooth-svg-clip-mask";

const ART = \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="280" cy="110" r="50" fill="#fde68a"/><path d="M0 400 L0 280 C80 240 160 320 240 270 C300 235 350 260 400 240 L400 400 Z" fill="#0f172a" fill-opacity="0.55"/></svg>\`)}\`;

const MORPH_PATHS = [
  "M0.5,0.02 C0.75,0.02 0.98,0.25 0.98,0.5 C0.98,0.75 0.75,0.98 0.5,0.98 C0.25,0.98 0.02,0.75 0.02,0.5 C0.02,0.25 0.25,0.02 0.5,0.02 Z",
  "M0.5,0.1 C0.85,0.05 0.95,0.35 0.9,0.55 C0.95,0.85 0.65,0.95 0.5,0.9 C0.15,0.98 0.05,0.65 0.1,0.45 C0.05,0.15 0.35,0.05 0.5,0.1 Z",
];

export default function Demo() {
  return (
    <div className="smooth-scope grid w-full place-items-center">
      <SvgClipMask animate="morph" morphPaths={MORPH_PATHS} shape="blob">
        <img alt="Coastline at dusk, drawn as flat shapes" className="size-52 object-cover" src={ART} />
      </SvgClipMask>
    </div>
  );
}
`;export{e as default};