var e=`import MediaBetweenText from "./fancy-media-between-text";

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="140" cy="60" r="28" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const TILES = [
  tile("#f97316", "#fde68a"),
  tile("#0ea5e9", "#a7f3d0"),
  tile("#8b5cf6", "#f9a8d4"),
  tile("#14b8a6", "#1e3a8a"),
  tile("#ef4444", "#fcd34d"),
  tile("#22c55e", "#0f766e"),
];

export default function Demo() {
  return (
    <div className="grid h-[200px] w-[360px] place-items-center">
      <MediaBetweenText
        firstText="that's a nice ("
        secondText=") chair!"
        mediaUrl={TILES[0]}
        mediaType="image"
        triggerType="hover"
        mediaContainerClassName="h-[40px] overflow-hidden mx-1 mt-1"
        className="flex cursor-pointer flex-row items-center justify-center text-3xl font-light lowercase text-foreground"
        animationVariants={{
          initial: { width: 0 },
          animate: { width: "56px", transition: { duration: 0.4, type: "spring", bounce: 0 } },
        }}
      />
    </div>
  );
}
`;export{e as default};