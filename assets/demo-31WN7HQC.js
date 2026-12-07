var e=`import { useEffect, useState } from "react";
import AsciiRender from "./smooth-ascii-render";

// Draws a simple sunset scene on a canvas so the demo needs no image file.
function useScene() {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 240;
    canvas.height = 240;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const sky = ctx.createLinearGradient(0, 0, 0, 240);
    sky.addColorStop(0, "#1e3a8a");
    sky.addColorStop(1, "#f97316");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 240, 240);
    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.arc(120, 130, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.moveTo(0, 240);
    ctx.lineTo(0, 170);
    ctx.lineTo(70, 120);
    ctx.lineTo(130, 175);
    ctx.lineTo(180, 140);
    ctx.lineTo(240, 180);
    ctx.lineTo(240, 240);
    ctx.fill();
    setSrc(canvas.toDataURL("image/png"));
  }, []);
  return src;
}

export default function Demo() {
  const src = useScene();
  const [ascii, setAscii] = useState(true);
  return (
    <div className="smooth-scope flex flex-col items-center gap-3">
      <div className="grid size-52 place-items-center overflow-hidden">
        {src && ascii ? (
          <AsciiRender alt="Sunset scene drawn in ASCII" className="max-h-full max-w-full" color="source" columns={46} fontSize={5} source={{ src, type: "image" }} />
        ) : src ? (
          <img alt="Sunset scene" className="size-full rounded-lg object-cover" src={src} />
        ) : null}
      </div>
      <button
        aria-pressed={ascii}
        className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted"
        onClick={() => setAscii((value) => !value)}
        type="button"
      >
        {ascii ? "Show original" : "Show ASCII"}
      </button>
    </div>
  );
}
`;export{e as default};