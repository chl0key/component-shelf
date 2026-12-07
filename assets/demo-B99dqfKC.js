var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/morphing-icon.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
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

import React, { useState } from 'react';
import { Bookmark, BookmarkCheck, Volume2, VolumeX, Sun, Moon, Play, Pause, Lock, Unlock } from 'lucide-react';
import { cn } from "@/lib/utils";
import { MorphingIcon } from "./easy-morphing-icon";

export const MorphingIconShowcase: React.FC = () => {
  const [activeBookmark, setActiveBookmark] = useState(false);
  const [activeAudio, setActiveAudio] = useState(false);
  const [activeTheme, setActiveTheme] = useState(false);
  const [activeMedia, setActiveMedia] = useState(false);
  const [activeLock, setActiveLock] = useState(false);
  const [isCtaActive, setIsCtaActive] = useState(false);

  return (
    <div className="py-12 flex flex-col items-center justify-center gap-7 w-full max-w-md mx-auto select-none">
      {/* Primary Interactive Action Button */}
      <button
        type="button"
        onClick={() => setIsCtaActive((prev) => !prev)}
        className="px-5 py-2.5 rounded-full bg-muted border border-border hover:border-border flex items-center gap-2.5 text-xs font-medium text-foreground transition-all duration-200 active:scale-95 shadow-xs cursor-pointer group"
      >
        <MorphingIcon
          active={isCtaActive}
          from={<Bookmark className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />}
          to={<BookmarkCheck className="w-4 h-4 text-emerald-400" />}
          size={16}
        />
        <span>{isCtaActive ? 'Saved to Collection' : 'Save to Collection'}</span>
      </button>

      {/* Minimal Floating Action Strip */}
      <div className="flex items-center gap-1.5 p-2 rounded-2xl bg-muted/90 border border-border backdrop-blur-md shadow-lg">
        {/* Bookmark */}
        <button
          type="button"
          onClick={() => setActiveBookmark((prev) => !prev)}
          className={cn(
            'p-3 rounded-xl transition-all duration-200 active:scale-90 cursor-pointer',
            activeBookmark
              ? 'bg-foreground text-emerald-400 border border-border shadow-xs'
              : 'text-muted-foreground hover:text-foreground hover:bg-foreground/60 border border-transparent'
          )}
          title={activeBookmark ? 'Saved' : 'Bookmark'}
          aria-label="Toggle Bookmark"
        >
          <MorphingIcon
            active={activeBookmark}
            from={<Bookmark className="w-5 h-5" />}
            to={<BookmarkCheck className="w-5 h-5 text-emerald-400" />}
            size={20}
          />
        </button>

        {/* Audio */}
        <button
          type="button"
          onClick={() => setActiveAudio((prev) => !prev)}
          className={cn(
            'p-3 rounded-xl transition-all duration-200 active:scale-90 cursor-pointer',
            activeAudio
              ? 'bg-foreground text-rose-400 border border-border shadow-xs'
              : 'text-muted-foreground hover:text-foreground hover:bg-foreground/60 border border-transparent'
          )}
          title={activeAudio ? 'Muted' : 'Sound On'}
          aria-label="Toggle Audio"
        >
          <MorphingIcon
            active={activeAudio}
            from={<Volume2 className="w-5 h-5" />}
            to={<VolumeX className="w-5 h-5 text-rose-400" />}
            size={20}
          />
        </button>

        {/* Theme */}
        <button
          type="button"
          onClick={() => setActiveTheme((prev) => !prev)}
          className={cn(
            'p-3 rounded-xl transition-all duration-200 active:scale-90 cursor-pointer',
            activeTheme
              ? 'bg-foreground text-sky-400 border border-border shadow-xs'
              : 'text-muted-foreground hover:text-foreground hover:bg-foreground/60 border border-transparent'
          )}
          title={activeTheme ? 'Dark Mode' : 'Light Mode'}
          aria-label="Toggle Theme"
        >
          <MorphingIcon
            active={activeTheme}
            from={<Sun className="w-5 h-5 text-amber-400" />}
            to={<Moon className="w-5 h-5 text-sky-400" />}
            size={20}
          />
        </button>

        {/* Media */}
        <button
          type="button"
          onClick={() => setActiveMedia((prev) => !prev)}
          className={cn(
            'p-3 rounded-xl transition-all duration-200 active:scale-90 cursor-pointer',
            activeMedia
              ? 'bg-foreground text-emerald-400 border border-border shadow-xs'
              : 'text-muted-foreground hover:text-foreground hover:bg-foreground/60 border border-transparent'
          )}
          title={activeMedia ? 'Playing' : 'Paused'}
          aria-label="Toggle Playback"
        >
          <MorphingIcon
            active={activeMedia}
            from={<Play className="w-5 h-5" />}
            to={<Pause className="w-5 h-5 text-emerald-400" />}
            size={20}
          />
        </button>

        {/* Lock */}
        <button
          type="button"
          onClick={() => setActiveLock((prev) => !prev)}
          className={cn(
            'p-3 rounded-xl transition-all duration-200 active:scale-90 cursor-pointer',
            activeLock
              ? 'bg-foreground text-amber-400 border border-border shadow-xs'
              : 'text-muted-foreground hover:text-foreground hover:bg-foreground/60 border border-transparent'
          )}
          title={activeLock ? 'Unlocked' : 'Locked'}
          aria-label="Toggle Lock"
        >
          <MorphingIcon
            active={activeLock}
            from={<Lock className="w-5 h-5" />}
            to={<Unlock className="w-5 h-5 text-amber-400" />}
            size={20}
          />
        </button>
      </div>

      {/* Minimal Status Hint */}
      <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Click any action to trigger spring rotation & morph
      </span>
    </div>
  );
};

export default MorphingIconShowcase;
`;export{e as default};