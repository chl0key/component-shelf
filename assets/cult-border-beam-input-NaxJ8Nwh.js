var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/border-beam-input), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: the border-beam package comes from the shelf's Libraries.dev Border Beam copy (registry/border-beam); shadcn/ui primitives are imported from their shelf folders (registry/shadcn-*).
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

/**
 * \`border-beam\` around \`InputPrimitive\` or \`InputGroup\` — default \`beamSize="line"\` bottom-travel glow.
 * \`className\` is merged onto both the beam wrapper and the inner control so width constraints match.
 * The wrapper is a column flex shell (\`borderBeamFieldShellClass\`) so the beam box stretches to the
 * same width as the control in flex layouts. Note: \`beamSize="line"\` draws a traveling spot along the
 * bottom (not a static full-width bar); use \`beamSize="md"\` for a full border glow.
 *
 * \`BorderBeamInput\` uses \`@base-ui/react/input\` directly (not \`components/ui/input\`) so styling is
 * controlled here via \`borderBeamInputPrimitiveClass\` and \`className\`.
 */
import type { ComponentProps, CSSProperties } from "react"
import { forwardRef } from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import {
  BorderBeam,
  type BorderBeamProps,
  type BorderBeamSize,
} from "../border-beam/border-beam"

import { cn } from "@/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "../shadcn-input-group/shadcn-input-group"

/** Mirrors \`components/ui/input\` shell — adjust here for border-beam-specific fields. */
const borderBeamInputPrimitiveClass =
  "box-border h-7 w-full min-w-0 self-stretch rounded-md border border-input bg-input/20 px-2 py-0.5 text-sm outline-none transition-colors file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-xs/relaxed placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[2px] focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[2px] aria-invalid:ring-destructive/20 md:text-xs/relaxed dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"

/**
 * Beam layers use \`inset:0\` on this box — it must match the control width. \`flex\` + \`stretch\`
 * avoids shrink-to-content in flex parents; \`max-w-full\` keeps \`className\` max-width in sync.
 */
const borderBeamFieldShellClass =
  "flex w-full min-w-0 max-w-full flex-col items-stretch overflow-visible!"

type BeamShellProps = Pick<
  BorderBeamProps,
  | "colorVariant"
  | "theme"
  | "staticColors"
  | "duration"
  | "active"
  | "borderRadius"
  | "brightness"
  | "saturation"
  | "hueRange"
  | "strength"
  | "onActivate"
  | "onDeactivate"
> & {
  beamSize?: BorderBeamSize
  borderBeamClassName?: string
  borderBeamStyle?: CSSProperties
}

export type BorderBeamInputProps = ComponentProps<typeof InputPrimitive> &
  BeamShellProps & {
    /** Fully rounded input (matches pill search bars). */
    pill?: boolean
  }

export const BorderBeamInput = forwardRef<HTMLDivElement, BorderBeamInputProps>(
  function BorderBeamInput(
    {
      beamSize = "line",
      borderBeamClassName,
      borderBeamStyle,
      theme = "auto",
      colorVariant,
      staticColors,
      duration,
      active,
      borderRadius,
      brightness,
      saturation,
      hueRange,
      strength,
      onActivate,
      onDeactivate,
      pill,
      className,
      type,
      ...inputProps
    },
    ref
  ) {
    return (
      <BorderBeam
        active={active}
        borderRadius={borderRadius}
        brightness={brightness}
        className={cn(
          borderBeamFieldShellClass,
          borderBeamClassName,
          className
        )}
        colorVariant={colorVariant}
        duration={duration}
        hueRange={hueRange}
        onActivate={onActivate}
        onDeactivate={onDeactivate}
        ref={ref}
        saturation={saturation}
        size={beamSize}
        staticColors={staticColors}
        strength={strength}
        style={borderBeamStyle}
        theme={theme}
      >
        <InputPrimitive
          className={cn(
            borderBeamInputPrimitiveClass,
            pill && "h-9 rounded-full",
            className
          )}
          data-slot="input"
          type={type}
          {...inputProps}
        />
      </BorderBeam>
    )
  }
)

BorderBeamInput.displayName = "BorderBeamInput"

export type BorderBeamInputGroupProps = ComponentProps<typeof InputGroup> &
  BeamShellProps & {
    /** Full pill shape (\`rounded-full\`, taller shell). */
    pill?: boolean
  }

export const BorderBeamInputGroup = forwardRef<
  HTMLDivElement,
  BorderBeamInputGroupProps
>(function BorderBeamInputGroup(
  {
    beamSize = "line",
    borderBeamClassName,
    borderBeamStyle,
    theme = "auto",
    colorVariant,
    staticColors,
    duration,
    active,
    borderRadius,
    brightness,
    saturation,
    hueRange,
    strength,
    onActivate,
    onDeactivate,
    pill,
    className,
    ...groupProps
  },
  ref
) {
  return (
    <BorderBeam
      active={active}
      borderRadius={borderRadius}
      brightness={brightness}
      className={cn(borderBeamFieldShellClass, borderBeamClassName, className)}
      colorVariant={colorVariant}
      duration={duration}
      hueRange={hueRange}
      onActivate={onActivate}
      onDeactivate={onDeactivate}
      ref={ref}
      saturation={saturation}
      size={beamSize}
      staticColors={staticColors}
      strength={strength}
      style={borderBeamStyle}
      theme={theme}
    >
      <InputGroup
        className={cn(
          "min-w-0 self-stretch",
          pill && "h-9 rounded-full has-[textarea]:rounded-md",
          className
        )}
        {...groupProps}
      />
    </BorderBeam>
  )
})

BorderBeamInputGroup.displayName = "BorderBeamInputGroup"

export function BorderBeamInputGroupAddon(
  props: ComponentProps<typeof InputGroupAddon>
) {
  return <InputGroupAddon {...props} />
}
BorderBeamInputGroupAddon.displayName = "BorderBeamInputGroupAddon"

export function BorderBeamInputGroupButton(
  props: ComponentProps<typeof InputGroupButton>
) {
  return <InputGroupButton {...props} />
}
BorderBeamInputGroupButton.displayName = "BorderBeamInputGroupButton"

export function BorderBeamInputGroupInput(
  props: ComponentProps<typeof InputGroupInput>
) {
  return <InputGroupInput {...props} />
}
BorderBeamInputGroupInput.displayName = "BorderBeamInputGroupInput"

export function BorderBeamInputGroupText(
  props: ComponentProps<typeof InputGroupText>
) {
  return <InputGroupText {...props} />
}
BorderBeamInputGroupText.displayName = "BorderBeamInputGroupText"

export function BorderBeamInputGroupTextarea(
  props: ComponentProps<typeof InputGroupTextarea>
) {
  return <InputGroupTextarea {...props} />
}
BorderBeamInputGroupTextarea.displayName = "BorderBeamInputGroupTextarea"
`;export{e as default};