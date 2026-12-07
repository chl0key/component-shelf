var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/character-carousel/CharacterCarousel.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: a variant switch over the shelf's Character filmstrip and Character wave items, imported from their folders.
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

import { CharacterFilmstrip } from "../character-filmstrip/character-filmstrip";
import { CharacterWave } from "../character-wave/character-wave";

export type CharacterCarouselVariant = "filmstrip" | "wave";
export type CharacterCarouselProps = { variant?: CharacterCarouselVariant; className?: string };

export function CharacterCarousel({ variant = "filmstrip", className }: CharacterCarouselProps) {
  return variant === "wave" ? <CharacterWave className={className} /> : <CharacterFilmstrip className={className} />;
}
`;export{e as default};