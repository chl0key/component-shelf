var e=`// From FeralUI (https://feralui.dev/stamp), MIT. Copyright (c) 2026 mortspace.
// Adapted for Chloe's component shelf: TextMorph now comes from ./text-morph, a plain stand-in for the torph package, so the button label swaps without torph's morph animation.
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

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { TextMorph } from './text-morph'
import { LABEL_SPRING } from './timing'

const ARM_MS = 250
const HOLD_MS = 1500

type HoldButtonProps = {
  label: string
  holdingLabel: string
  onPress: (fromKeyboard: boolean) => void
  onHold: () => void
  onPressStart?: () => void
}

type Hold = { arm: number; fire: number; held: boolean }

export function HoldButton({
  label,
  holdingLabel,
  onPress,
  onHold,
  onPressStart,
}: HoldButtonProps) {
  const [holding, setHolding] = useState(false)
  const hold = useRef<Hold | null>(null)
  const latest = useRef(onHold)
  latest.current = onHold

  const clearTimers = () => {
    if (!hold.current) return
    window.clearTimeout(hold.current.arm)
    window.clearTimeout(hold.current.fire)
  }

  useEffect(() => clearTimers, [])

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return
    onPressStart?.()
    const next: Hold = { arm: 0, fire: 0, held: false }
    next.arm = window.setTimeout(() => {
      next.held = true
      setHolding(true)
    }, ARM_MS)
    next.fire = window.setTimeout(() => {
      setHolding(false)
      latest.current()
    }, HOLD_MS)
    hold.current = next
  }

  const release = () => {
    clearTimers()
    setHolding(false)
  }

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const wasHeld = hold.current?.held
    hold.current = null
    if (!wasHeld) onPress(e.detail === 0)
  }

  return (
    <button
      type="button"
      className={holding ? 'stp-btn is-holding' : 'stp-btn'}
      onPointerDown={onPointerDown}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onContextMenu={(e) => e.preventDefault()}
      onClick={onClick}
    >
      <span className="stp-btn-fill" />
      <TextMorph as="span" className="stp-btn-label" ease={LABEL_SPRING} numbers={false}>
        {holding ? holdingLabel : label}
      </TextMorph>
    </button>
  )
}
`;export{e as default};