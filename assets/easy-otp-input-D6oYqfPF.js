var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/OtpInput.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: framer-motion imports now use motion/react, EasyUI theme tokens mapped to shelf tokens, helper files copied into this folder.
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

import React, { useEffect, useRef, useState } from 'react';
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface OTPInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  className?: string;
  boxClassName?: string;
  'aria-label'?: string;
}

const DIGIT_REGEX = /^[0-9]$/;

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  autoFocus = false,
  disabled = false,
  className,
  boxClassName,
  'aria-label': ariaLabel = 'One-time passcode',
}) => {
  const isControlled = value !== undefined;
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length }, (_, i) => value?.[i] ?? '')
  );
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Keep internal state in sync when used as a controlled component.
  useEffect(() => {
    if (isControlled) {
      setDigits(Array.from({ length }, (_, i) => value?.[i] ?? ''));
    }
  }, [value, length, isControlled]);

  useEffect(() => {
    if (autoFocus) inputRefs.current[0]?.focus();
  }, [autoFocus]);

  const emit = (next: string[]) => {
    const joined = next.join('');
    onChange?.(joined);
    if (joined.length === length && next.every(Boolean)) {
      onComplete?.(joined);
    }
  };

  const setDigitAt = (index: number, char: string) => {
    const next = [...digits];
    next[index] = char;
    if (!isControlled) setDigits(next);
    emit(next);
    setPoppedIndex(index);
  };

  const handleChange = (index: number, raw: string) => {
    const char = raw.slice(-1);
    if (char && !DIGIT_REGEX.test(char)) return;

    setDigitAt(index, char);

    if (char && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setDigitAt(index, '');
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDigitAt(index - 1, '');
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\\D/g, '').slice(0, length);
    if (!pasted) return;
    e.preventDefault();

    const next = Array.from({ length }, (_, i) => pasted[i] ?? '');
    if (!isControlled) setDigits(next);
    emit(next);
    setPoppedIndex(pasted.length - 1);

    const focusIndex = Math.min(pasted.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn('flex gap-2', className)}
    >
      {Array.from({ length }).map((_, i) => (
        <motion.input
          key={i}
          ref={(el) => {
            inputRefs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          value={digits[i] ?? ''}
          disabled={disabled}
          aria-label={\`Digit \${i + 1} of \${length}\`}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          animate={poppedIndex === i ? { scale: [1, 1.25, 1] } : { scale: 1 }}
          onAnimationComplete={() => {
            if (poppedIndex === i) setPoppedIndex(null);
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          className={cn(
            'h-12 w-10 rounded-md border border-white bg-gray-200 text-black dark:border-[#1F1F1F] dark:bg-[#0E0E0E] dark:text-white',
            'text-center text-lg font-medium',
            'outline-none focus:border-[#7C3AED] placeholder:text-gray-400',
            'disabled:cursor-not-allowed disabled:opacity-50',
            boxClassName
          )}
        />
      ))}
    </div>
  );
};`;export{e as default};