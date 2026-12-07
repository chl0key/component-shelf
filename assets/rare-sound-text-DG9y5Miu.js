var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/SoundText/SoundText.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: framer-motion to motion/react, webkitAudioContext typed, per-letter tilt memoised.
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

import { useCallback, useEffect, useMemo, useRef } from "react";
import { motion, useAnimationControls } from "motion/react";
import { cn } from "@/lib/utils";

interface SoundTextProps {
  text: string;
  className?: string;
  basePitch?: number; // base frequency in Hz
}

// Pentatonic-ish scale ratios relative to the base pitch
const SCALE_RATIOS = [
  1, // root
  1.125, // major 2nd
  1.25, // major 3rd
  1.5, // perfect 5th
  1.667, // major 6th
  2, // octave
];

type WindowWithWebkitAudio = Window & { webkitAudioContext?: typeof AudioContext };

export default function SoundText({ text = "Hover over me", className, basePitch = 300 }: SoundTextProps) {
  const audioContextRef = useRef<AudioContext | null>(null);

  // Initialise AudioContext lazily on user interaction
  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      const Ctor = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!Ctor) return;
      audioContextRef.current = new Ctor();
    }
    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume();
    }
  }, []);

  const playSound = useCallback(
    (index: number) => {
      initAudio();
      if (!audioContextRef.current) return;

      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Cycle through the scale to make a little melody
      const scaleIndex = index % SCALE_RATIOS.length;
      const octaveOffset = Math.floor(index / SCALE_RATIOS.length);
      const frequency = basePitch * SCALE_RATIOS[scaleIndex] * Math.pow(2, octaveOffset * 0.5);

      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      // Envelope: fast attack, smooth decay
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    },
    [basePitch, initAudio]
  );

  useEffect(() => {
    return () => {
      const ctx = audioContextRef.current;
      if (ctx && ctx.state !== "closed") {
        ctx.close().catch(() => {});
      }
    };
  }, []);

  const letters = text.split("");

  return (
    <motion.div
      className={cn("flex cursor-default flex-wrap select-none", className)}
      variants={{ hover: { transition: { staggerChildren: 0.05 } } }}
      initial="initial"
      whileHover="hover"
      onMouseEnter={initAudio}
    >
      {letters.map((letter, index) => {
        if (letter === " ") {
          return (
            <span key={index} className="w-2">
              {" "}
            </span>
          );
        }
        return <Letter key={index} char={letter} index={index} onHover={() => playSound(index)} />;
      })}
    </motion.div>
  );
}

// Individual letter, so each one animates on its own
const Letter = ({ char, index, onHover }: { char: string; index: number; onHover: () => void }) => {
  const controls = useAnimationControls();

  // Small random tilt for an organic feel
  const randomRotate = useMemo(() => Math.random() * 10 - 5, []);

  return (
    <motion.span
      className="relative inline-block"
      onMouseEnter={() => {
        onHover();
        controls.start({
          y: -10,
          scale: 1.3,
          rotate: randomRotate,
          color: "#A855F7", // purple-500 highlight
          textShadow: "0px 0px 8px rgba(168, 85, 247, 0.6)",
          transition: { type: "spring", stiffness: 500, damping: 10 },
        });
      }}
      onMouseLeave={() => {
        controls.start({
          y: 0,
          scale: 1,
          rotate: 0,
          color: "inherit",
          textShadow: "none",
          transition: { type: "spring", stiffness: 300, damping: 20 },
        });
      }}
      animate={controls}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.02, type: "spring", stiffness: 200 }}
    >
      {char}
    </motion.span>
  );
};

export { SoundText };
`;export{e as default};