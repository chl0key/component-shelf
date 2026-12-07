var e=`// From FeralUI (https://feralui.dev/stamp), MIT. Copyright (c) 2026 mortspace.
// Adapted for Chloe's component shelf: unchanged apart from this header.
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

import type { CSSProperties } from 'react'
import { INKS, INK_KEYS } from './options'
import { arrowSelect } from './radio'
import type { StampInk } from './types'

type InkPickerProps = {
  value: StampInk
  onChange: (ink: StampInk) => void
}

export function InkPicker({ value, onChange }: InkPickerProps) {
  return (
    <div
      className="stp-swatches"
      role="radiogroup"
      aria-label="Ink"
      onKeyDown={(e) => arrowSelect(e, INK_KEYS, value, onChange)}
    >
      {INK_KEYS.map((ink) => (
        <button
          key={ink}
          type="button"
          role="radio"
          data-key={ink}
          aria-checked={ink === value}
          aria-label={INKS[ink].name}
          tabIndex={ink === value ? 0 : -1}
          className="stp-sw"
          style={{ '--c': INKS[ink].color } as CSSProperties}
          onClick={() => onChange(ink)}
        >
          <span />
        </button>
      ))}
    </div>
  )
}
`;export{e as default};