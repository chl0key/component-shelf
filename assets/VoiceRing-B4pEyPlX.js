var e=`// From Libraries.dev / voice-ring (https://github.com/Jakubantalik/Libraries.dev/tree/main/packages/voice-ring/src/VoiceRing.tsx), MIT. Copyright (c) 2026 Jakub Antalik.
// Adapted for Chloe's component shelf: copied as is.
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

// VoiceRing — the aura types of the voice orbs, on their own. \`ring\`: signal's
// rings drawn in light, a blooming spectrum with chromatic fringes that bends
// with the voice and leans toward where it comes from. \`mono\`: the same rings
// as two loops of grey tube, which a voice opens into a turning globe.
//
// The React package (npm \`voice-ring\`). The SwiftUI port, VoiceRingKit,
// draws the same engine (ports/ios/VoiceRingKit).

import type { VoiceOrbProps } from './types';
import { VoiceOrb } from './VoiceOrb';

export type VoiceRingType = 'ring' | 'mono';

export type VoiceRingProps = Omit<VoiceOrbProps, 'type' | 'frame'> & {
  /**
   * How the ring is drawn: \`ring\`, a glassy ribbon with a spectrum running
   * round it, or \`mono\`, two loops of grey tube that a voice opens into a
   * turning globe, an emotion colouring the tube. @default 'ring'
   */
  type?: VoiceRingType;
};

const ORB_TYPE = { ring: 'aura', mono: 'aura-mono' } as const;

/** A voice-reactive ring: VoiceOrb with its type fixed to one of the two aura types. */
export function VoiceRing({ type = 'ring', ...props }: VoiceRingProps) {
  return <VoiceOrb {...props} type={ORB_TYPE[type]} />;
}
`;export{e as default};