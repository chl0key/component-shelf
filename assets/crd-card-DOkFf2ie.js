var e=`"use client";

// From crd-ui (https://github.com/JuandaGarcia/crd-ui/blob/main/packages/crd-ui/src/react.tsx), MIT. Copyright (c) 2026 Juan David Garcia Rincon.
// Adapted for Chloe's component shelf: the package stylesheet is injected from ./styles.ts so no CSS import is needed.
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

import { useEffect, useRef } from 'react';
import {
  type Brand,
  type CardInstance,
  type CardOptions,
  type CardSlot,
  type CardVariant,
  type CopyField,
  type FocusedField,
  createCard,
} from './index';
import { CRD_UI_CSS } from './styles';

export type { Brand, CardSlot, CardVariant, CopyField, FocusedField };
export { brandFromStripe } from './index';

export interface CardProps {
  number?: string;
  name?: string;
  expiry?: string;
  cvc?: string;
  focused?: FocusedField | null;
  /** Visual finish of the card. Default: 'sunset' (brand-tinted blooms). */
  variant?: CardVariant;
  /** Pointer-tracked 3D hover tilt with a light glare. Default: false. */
  tilt?: boolean;
  /**
   * Force the displayed brand instead of deriving it from \`number\` — for
   * providers that report the brand without exposing the number (e.g. Stripe
   * Elements). \`null\` shows the unknown state; omit for automatic detection.
   */
  brand?: Brand | null;
  /**
   * Show only the last digits ('•••• •••• •••• 4242') when the full number is
   * unknown — saved cards or post-tokenization summaries. Ignored while
   * \`number\` has digits.
   */
  last4?: string;
  /**
   * 'form' (default) is the payment-form preview; 'display' presents an
   * existing card for dashboards (expiry/CVC on the front, no flip, reveal by
   * passing the real values).
   */
  layout?: 'form' | 'display';
  /**
   * Make the revealed number, expiry and CVC click-to-copy (display layout
   * only). Default: false.
   */
  copyable?: boolean;
  /**
   * Extra classes per part of the card (utility-first styling of internal
   * sections). Merged with the built-in classes. See CardSlot for the keys.
   */
  classNames?: Partial<Record<CardSlot, string>>;
  placeholders?: CardOptions['placeholders'];
  locale?: CardOptions['locale'];
  logos?: CardOptions['logos'];
  /** Called whenever the detected brand changes (null when unrecognized). */
  onBrandChange?: (brand: Brand | null) => void;
  /** Called after a copyable field is copied to the clipboard. */
  onCopy?: (field: CopyField, value: string) => void;
  /** Classes for the card root (\`.crd\`) — shorthand for \`classNames.root\`. */
  className?: string;
}

/**
 * Controlled card preview. Wraps the vanilla \`crd-ui\` renderer: the core owns
 * the markup; this component only forwards props on each render.
 */
export function Card({
  number = '',
  name = '',
  expiry = '',
  cvc = '',
  focused = null,
  variant = 'sunset',
  tilt = false,
  brand,
  last4 = '',
  layout = 'form',
  copyable = false,
  classNames,
  placeholders,
  locale,
  logos,
  onBrandChange,
  onCopy,
  className,
}: CardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<CardInstance | null>(null);
  const brandRef = useRef<Brand | null>(null);
  const onBrandChangeRef = useRef(onBrandChange);
  onBrandChangeRef.current = onBrandChange;
  const onCopyRef = useRef(onCopy);
  onCopyRef.current = onCopy;

  // placeholders/locale/logos/onCopy are creation-time options of the core;
  // changing them after mount is not supported (recreate with a \`key\`). onCopy
  // goes through a stable wrapper so a fresh handler each render still fires.
  const initialOptionsRef = useRef({
    placeholders,
    locale,
    logos,
    onCopy: (field: CopyField, value: string) => onCopyRef.current?.(field, value),
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const card = createCard(container, initialOptionsRef.current);
    cardRef.current = card;
    return () => {
      cardRef.current = null;
      card.destroy();
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    // \`className\` targets the card root (.crd), like every other component
    // library — the container div is only an internal mount point, and a
    // custom property set on it would never reach the card anyway.
    const root = [className, classNames?.root].filter(Boolean).join(' ');
    card.update({
      number,
      name,
      expiry,
      cvc,
      focused,
      variant,
      tilt,
      brand,
      last4,
      layout,
      copyable,
      classNames: root ? { ...classNames, root } : classNames,
    });
    if (card.brand !== brandRef.current) {
      brandRef.current = card.brand;
      onBrandChangeRef.current?.(card.brand);
    }
  }, [number, name, expiry, cvc, focused, variant, tilt, brand, last4, layout, copyable, classNames, className]);

  return (
    <>
      <style>{CRD_UI_CSS}</style>
      <div ref={containerRef} />
    </>
  );
}
`;export{e as default};