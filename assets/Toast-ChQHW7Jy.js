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

import { useEffect, useRef, type Ref } from 'react'

type ToastProps = {
  open: boolean
  top: number
  text: string
  onUndo: () => void
  onDone: () => void
  onPressStart?: () => void
  ref?: Ref<HTMLDivElement>
}

export function Toast({ open, top, text, onUndo, onDone, onPressStart, ref }: ToastProps) {
  const doneRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) doneRef.current?.focus({ preventScroll: true })
  }, [open])

  return (
    <div
      ref={ref}
      className={open ? 'stp-toast is-in' : 'stp-toast'}
      style={{ top }}
      inert={!open}
      role="status"
    >
      <span className="stp-toast-dot" />
      <span className="stp-toast-text">{text}</span>
      <button
        type="button"
        className="stp-btn is-quiet"
        onPointerDown={onPressStart}
        onClick={onUndo}
      >
        Undo
      </button>
      <button
        ref={doneRef}
        type="button"
        className="stp-btn"
        onPointerDown={onPressStart}
        onClick={onDone}
      >
        Done
      </button>
    </div>
  )
}
`;export{e as default};