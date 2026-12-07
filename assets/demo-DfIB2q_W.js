var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/hover-video-player), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

import { GradientHeading } from "../cult-gradient-heading/cult-gradient-heading"
import { HoverVideoPlayer } from "./cult-hover-video-player"

export default function HoverVideoPlayerDemo() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-12 py-12">
      <div className="text-center">
        <GradientHeading>Hover video player</GradientHeading>
      </div>
      <motion.div
        animate={shouldReduceMotion ? "expanded" : "collapsed"}
        className="flex aspect-video w-full max-w-4xl items-center justify-center"
        initial={false}
        whileHover={shouldReduceMotion ? undefined : "expanded"}
      >
        <motion.div
          variants={{
            collapsed: { width: "50%" },
            expanded: { width: "100%" },
          }}
          transition={{
            type: "spring",
            duration: 0.42,
            bounce: 0,
          }}
          className={cn(
            "group relative flex transform-gpu flex-col overflow-hidden rounded-lg",
            "bg-white shadow-sm ring-1 ring-black/5",
            "data-dark:bg-stone-800 data-dark:ring-white/15"
          )}
        >
          <HoverVideoPlayer
            videoSrc="https://player.vimeo.com/video/1037289858"
            thumbnailSrc="https://www.cult-ui.com/placeholders/newcopy-thumbnail.png"
            enableControls
            style={{
              width: "100%",
              maxWidth: "100vw",
              aspectRatio: "16/9",
            }}
          />
        </motion.div>
      </motion.div>

      <a href="https://www.newcult.co" target="_blank" rel="noreferrer">
        newcopy.ai
      </a>
    </div>
  )
}
`;export{e as default};