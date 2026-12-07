var e=`"use client";

// From beUI (https://beui.dev/components/motion/action-swap/blur), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed action-swap-blur.tsx -> beui-action-swap-blur.tsx.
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

// beui.dev/components/motion/action-swap/blur

import {
  ActionSwapButton,
  ActionSwapIcon,
  ActionSwapText,
  type ActionSwapButtonProps,
  type ActionSwapIconProps,
  type ActionSwapTextProps,
} from "./motion/action-swap";

export type {
  ActionSwapButtonSize,
  ActionSwapButtonVariant,
  ActionSwapItem,
} from "./motion/action-swap";

export type ActionSwapBlurButtonProps = Omit<ActionSwapButtonProps, "animation">;
export type ActionSwapBlurTextProps = Omit<ActionSwapTextProps, "animation">;
export type ActionSwapBlurIconProps = Omit<ActionSwapIconProps, "animation">;

export function ActionSwapBlurButton(props: ActionSwapBlurButtonProps) {
  return <ActionSwapButton {...props} animation="blur" />;
}

export function ActionSwapBlurText(props: ActionSwapBlurTextProps) {
  return <ActionSwapText {...props} animation="blur" />;
}

export function ActionSwapBlurIcon(props: ActionSwapBlurIconProps) {
  return <ActionSwapIcon {...props} animation="blur" />;
}
`;export{e as default};