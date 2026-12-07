var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/music-toggle.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import MusicToggle from "./smooth-music-toggle";
import { useState } from "react";

const PlayerDemo = () => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0.35);

  return (
    <div className="flex items-center justify-center p-8">
      <MusicToggle
        artist="SmoothUI Radio"
        onPlayingChange={setPlaying}
        onSeek={setProgress}
        playing={playing}
        progress={progress}
        title="Midnight Drive"
      />
    </div>
  );
};

const VisualDemo = () => (
  <div className="flex items-center justify-center p-8">
    <MusicToggle
      artist="Purely visual, no audio element"
      bars={16}
      defaultPlaying
      size={72}
      title="Caller-driven playback"
    />
  </div>
);

export const demoScenes = {
  "Caller-driven": VisualDemo,
  Features: PlayerDemo,
  Player: PlayerDemo,
};

function MusicToggleDemo() {
  return <PlayerDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <MusicToggleDemo />
    </div>
  );
}
`;export{e as default};