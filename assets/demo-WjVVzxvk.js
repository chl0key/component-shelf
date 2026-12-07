var e=`import { useEffect, useRef, useState } from "react";
import ImageGenerationPanel, { type ImageGenerationImage, type ImageGenerationStatus } from "./smooth-image-generation-panel";

const tile = (a: string, b: string, w = 320, h = 200) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="\${w}" height="\${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="\${w}" height="\${h}" fill="url(#g)"/><circle cx="\${w * 0.7}" cy="\${h * 0.35}" r="\${Math.min(w, h) * 0.18}" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const PALETTE = [
  ["#f97316", "#fde68a"],
  ["#0ea5e9", "#a7f3d0"],
  ["#8b5cf6", "#f9a8d4"],
  ["#14b8a6", "#1e3a8a"],
  ["#ef4444", "#fcd34d"],
  ["#22c55e", "#0f766e"],
  ["#6366f1", "#c7d2fe"],
  ["#db2777", "#fbcfe8"],
];

export default function Demo() {
  const [prompt, setPrompt] = useState("A quiet coast in warm evening light");
  const [status, setStatus] = useState<ImageGenerationStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<ImageGenerationImage[]>([]);
  const batch = useRef(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  // Fakes a generation run: queued, a progress ramp, then a gradient tile.
  const generate = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    batch.current += 1;
    const [a, b] = PALETTE[batch.current % PALETTE.length];
    setImages([]);
    setProgress(0);
    setStatus("queued");
    timers.current.push(window.setTimeout(() => setStatus("generating"), 500));
    for (let step = 1; step <= 20; step += 1) {
      timers.current.push(window.setTimeout(() => setProgress(step / 20), 500 + step * 110));
    }
    timers.current.push(
      window.setTimeout(() => {
        setImages([{ alt: "Generated gradient tile", id: String(batch.current), src: tile(a, b, 640, 360) }]);
        setStatus("done");
      }, 2800),
    );
  };

  return (
    <div className="smooth-scope w-[360px]">
      <ImageGenerationPanel
        aspectRatio="16 / 9"
        chrome="minimal"
        images={images}
        onCancel={() => setStatus("idle")}
        onGenerate={generate}
        onPromptChange={setPrompt}
        progress={progress}
        prompt={prompt}
        status={status}
      />
    </div>
  );
}
`;export{e as default};