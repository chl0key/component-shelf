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

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { STATUSES, STATUS_COPY } from './options'
import { arrowSelect } from './radio'
import type { StampStatus } from './types'

type StatusPickerProps = {
  value: StampStatus
  onChange: (status: StampStatus) => void
}

export function StatusPicker({ value, onChange }: StatusPickerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState<{ x: number; width: number } | null>(null)
  const [armed, setArmed] = useState(false)

  useLayoutEffect(() => {
    const selected = ref.current?.querySelector<HTMLElement>('[aria-checked="true"]')
    if (selected) setThumb({ x: selected.offsetLeft, width: selected.offsetWidth })
  }, [value])

  useEffect(() => {
    const timer = window.setTimeout(() => setArmed(true), 80)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div
      ref={ref}
      className="stp-seg"
      role="radiogroup"
      aria-label="Status"
      onKeyDown={(e) => arrowSelect(e, STATUSES, value, onChange)}
    >
      <span
        className={armed ? 'stp-seg-thumb is-armed' : 'stp-seg-thumb'}
        style={
          thumb ? { transform: \`translateX(\${thumb.x}px)\`, width: thumb.width } : { opacity: 0 }
        }
      />
      {STATUSES.map((status) => (
        <button
          key={status}
          type="button"
          role="radio"
          data-key={status}
          aria-checked={status === value}
          tabIndex={status === value ? 0 : -1}
          onClick={() => onChange(status)}
        >
          {STATUS_COPY[status].label}
        </button>
      ))}
    </div>
  )
}
`;export{e as default};