var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/emerald-horizon/EmeraldHorizonBackground.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: imports the npm three package instead of a pinned three@0.128 alias; Tailwind container classes.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import * as THREE from "three";
import { LUMINA_FRAGMENT_SHADER, LUMINA_VERTEX_SHADER } from "./emeraldHorizonShaders";

export type EmeraldHorizonBackgroundProps = { speed?: number; waveScale?: number; variation?: number; glow?: number; vignette?: number; hue?: number; className?: string };
export const EMERALD_HORIZON_DEFAULTS = { speed: 1, waveScale: 1, variation: 1, glow: 1, vignette: 1, hue: 0 } as const;
export function EmeraldHorizonBackground({ className = "", ...props }: EmeraldHorizonBackgroundProps) {
  const hostRef = useRef<HTMLDivElement>(null), canvasRef = useRef<HTMLCanvasElement>(null); const optionsRef = useRef({ ...EMERALD_HORIZON_DEFAULTS, ...props }); optionsRef.current = { ...EMERALD_HORIZON_DEFAULTS, ...props };
  useEffect(() => {
    const host = hostRef.current, canvas = canvasRef.current; if (!host || !canvas) return undefined;
    const scene = new THREE.Scene(); const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const uniforms = { u_time: { value: 0 }, u_resolution: { value: new THREE.Vector2(1, 1) }, u_wave_scale: { value: 1 }, u_variation: { value: 1 }, u_glow: { value: 1 }, u_vignette: { value: 1 } };
    const material = new THREE.ShaderMaterial({ vertexShader: LUMINA_VERTEX_SHADER, fragmentShader: LUMINA_FRAGMENT_SHADER, uniforms, depthWrite: false, depthTest: false }); const geometry = new THREE.PlaneGeometry(2, 2); scene.add(new THREE.Mesh(geometry, material));
    let frame = 0, visible = true, start = performance.now();
    const resize = () => { const bounds = host.getBoundingClientRect(); renderer.setSize(bounds.width, bounds.height, false); uniforms.u_resolution.value.set(bounds.width, bounds.height); };
    const render = (now: number) => { const options = optionsRef.current; uniforms.u_time.value = (now - start) * 0.001 * options.speed; uniforms.u_wave_scale.value = options.waveScale; uniforms.u_variation.value = options.variation; uniforms.u_glow.value = options.glow; uniforms.u_vignette.value = options.vignette; renderer.render(scene, camera); frame = visible && !document.hidden ? requestAnimationFrame(render) : 0; };
    const resizeObserver = new ResizeObserver(resize), intersection = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? true; if (visible && !frame) frame = requestAnimationFrame(render); if (!visible && frame) cancelAnimationFrame(frame), frame = 0; }); resizeObserver.observe(host); intersection.observe(host); resize(); frame = requestAnimationFrame(render);
    return () => { if (frame) cancelAnimationFrame(frame); resizeObserver.disconnect(); intersection.disconnect(); geometry.dispose(); material.dispose(); renderer.dispose(); };
  }, []);
  return <div ref={hostRef} className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030304]", className)}><canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" style={{ filter: \`hue-rotate(\${optionsRef.current.hue}deg)\` }} /></div>;
}
`;export{e as default};