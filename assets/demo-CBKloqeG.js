var e=`import PixelTrail from "./fancy-pixel-trail";

export default function Demo() {
  return (
    <div className="relative h-[200px] w-[360px] overflow-hidden rounded-xl bg-foreground text-background">
      <div className="absolute inset-0">
        <PixelTrail pixelSize={20} fadeDuration={500} pixelClassName="bg-background" />
      </div>
      <div className="pointer-events-none relative grid h-full place-items-center text-center">
        <div>
          <p className="font-mono text-2xl uppercase">Move the cursor</p>
          <p className="text-sm opacity-70">Pixels light up and fade.</p>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};