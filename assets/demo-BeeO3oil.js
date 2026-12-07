var e=`"use client";

import { useEffect, useState } from "react";
import { ImageGeneration } from "./img-fx";

// Paint a few placeholder "generated" images on a canvas so the demo needs no image files.
function makeImages(): string[] {
  const palettes = [
    ["#f97316", "#db2777", "#312e81"],
    ["#22d3ee", "#6366f1", "#0f172a"],
    ["#a3e635", "#14b8a6", "#134e4a"],
  ];
  return palettes.map(([a, b, c]) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 320;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 320, 320);
    g.addColorStop(0, a);
    g.addColorStop(0.55, b);
    g.addColorStop(1, c);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 320, 320);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(200, 120, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.moveTo(0, 320);
    ctx.lineTo(120, 170);
    ctx.lineTo(210, 260);
    ctx.lineTo(260, 210);
    ctx.lineTo(320, 280);
    ctx.lineTo(320, 320);
    ctx.fill();
    return canvas.toDataURL("image/png");
  });
}

export default function Demo() {
  const [images, setImages] = useState<string[]>([]);
  useEffect(() => setImages(makeImages()), []);
  return (
    <ImageGeneration preset="pixels-organic" images={images} autoReveal revealDelayRange={[1.5, 2.5]}>
      <div style={{ width: 180, height: 180, borderRadius: 20 }} />
    </ImageGeneration>
  );
}
`;export{e as default};