var e=`import ArcadePixel, { ARCADE_SPRITES } from "./smooth-arcade-pixel";

const GREEN_PHOSPHOR = ["transparent", "oklch(0.7 0.21 145)", "oklch(0.8 0.24 145)", "oklch(0.88 0.2 145)", "oklch(0.95 0.09 145)"];

export default function Demo() {
  return (
    <div className="smooth-scope w-[340px]">
      <div className="flex flex-col gap-4 overflow-hidden rounded-xl p-4" style={{ background: "oklch(0.17 0.035 145)" }}>
        <ArcadePixel animate="marquee" columns={60} crt glow={0.75} palette={GREEN_PHOSPHOR} pixelSize={5} scanlines text="HIGH SCORE 1250400 - PLAYER 1 - INSERT COIN * " />
        <div className="flex items-end justify-center gap-5">
          <ArcadePixel glow={0.7} palette={GREEN_PHOSPHOR} pixelSize={9} scanlines sprite={ARCADE_SPRITES.alien} />
          <ArcadePixel animate="blink" glow={0.7} loop palette={GREEN_PHOSPHOR} pixelSize={6} scanlines speed={0.7} sprite={ARCADE_SPRITES.heart} />
          <ArcadePixel glow={0.55} palette={GREEN_PHOSPHOR} pixelSize={6} scanlines sprite={ARCADE_SPRITES.arrow} />
        </div>
      </div>
    </div>
  );
}
`;export{e as default};