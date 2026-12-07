var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/organic-card), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: next/image and next/link swapped for <img> and <a>; the fade-in-up keyframes (global CSS on Cult UI's site) ship with the card; the default background uses var(--card).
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

import {
  createContext,
  useContext,
  type ComponentPropsWithoutRef,
  type HTMLAttributes,
  type ReactNode,
} from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

// Shelf note: Cult UI's site supplies the fade-in-up keyframes globally; the shelf ships them with the card.
const FADE_IN_UP_KEYFRAMES =
  "@keyframes organic-fade-in-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"

interface OrganicCardContextValue {
  backgroundColor: string
}

const OrganicCardContext = createContext<OrganicCardContextValue | null>(null)

function useOrganicCardContext() {
  const context = useContext(OrganicCardContext)

  if (!context) {
    throw new Error("OrganicCard components must be used inside OrganicCard.")
  }

  return context
}

interface OrganicCardSharedProps {
  children: ReactNode
  backgroundColor?: string
  className?: string
}

type OrganicCardWithHrefProps = OrganicCardSharedProps &
  Omit<
    ComponentPropsWithoutRef<"a">,
    "children" | "href" | "className"
  > & {
    href: string
  }

type OrganicCardWithoutHrefProps = OrganicCardSharedProps &
  Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    href?: never
  }

export type OrganicCardProps =
  | OrganicCardWithHrefProps
  | OrganicCardWithoutHrefProps

/** Props rest after OrganicCard omits children, backgroundColor, className — href branch only (narrows Link spread vs div union). */
type OrganicCardHrefPropsRest = Omit<
  OrganicCardWithHrefProps,
  "children" | "backgroundColor" | "className"
>

/** Props rest for the non-link card (div) — avoids Link vs div handler conflicts on the union. */
type OrganicCardDivPropsRest = Omit<
  OrganicCardWithoutHrefProps,
  "children" | "backgroundColor" | "className"
>

export function OrganicCard({
  children,
  backgroundColor = "var(--card)",
  className,
  ...props
}: OrganicCardProps) {
  const sharedClassName =
    "group/calloutCard group/organic-card relative flex h-full w-full max-w-[617px] flex-col overflow-hidden rounded-lg lg:rounded-xl"

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props as OrganicCardHrefPropsRest

    return (
      <OrganicCardContext.Provider value={{ backgroundColor }}>
        <a
          {...linkProps}
          className={cn(sharedClassName, className)}
          data-slot="organic-card"
          href={href}
        >
          {children}
          <style>{FADE_IN_UP_KEYFRAMES}</style>
        </a>
      </OrganicCardContext.Provider>
    )
  }

  return (
    <OrganicCardContext.Provider value={{ backgroundColor }}>
      <div
        {...(props as OrganicCardDivPropsRest)}
        className={cn(sharedClassName, className)}
        data-slot="organic-card"
      >
        {children}
        <style>{FADE_IN_UP_KEYFRAMES}</style>
      </div>
    </OrganicCardContext.Provider>
  )
}

export type OrganicCardBodyProps = ComponentPropsWithoutRef<"div">

export function OrganicCardBody({
  className,
  style,
  ...props
}: OrganicCardBodyProps) {
  const { backgroundColor } = useOrganicCardContext()

  return (
    <div
      {...props}
      className={cn(
        "flex w-full flex-1 flex-col justify-between rounded-t-lg p-4 text-foreground lg:rounded-t-xl",
        className
      )}
      data-slot="organic-card-body"
      style={{ backgroundColor, ...style }}
    />
  )
}

export type OrganicCardImageProps = Omit<
  ComponentPropsWithoutRef<"img">,
  "src" | "alt"
> & {
  src: string
  alt?: string
}

export function OrganicCardImage({
  alt = "Card image",
  className,
  style,
  height = 208,
  width = 670,
  ...props
}: OrganicCardImageProps) {
  return (
    <img
      {...props}
      alt={alt}
      className={cn(
        "mb-5 h-[138px] w-full animate-[organic-fade-in-up_600ms_cubic-bezier(0.23,1,0.32,1)_forwards] rounded object-cover opacity-0 sm:h-[168px]",
        className
      )}
      data-slot="organic-card-image"
      height={height}
      style={{ animationDelay: "150ms", ...style }}
      width={width}
    />
  )
}

export type OrganicCardEyebrowProps = ComponentPropsWithoutRef<"p">

export function OrganicCardEyebrow({
  className,
  style,
  ...props
}: OrganicCardEyebrowProps) {
  return (
    <p
      {...props}
      className={cn(
        "mb-5 animate-[organic-fade-in-up_600ms_cubic-bezier(0.23,1,0.32,1)_forwards] font-medium text-muted-foreground text-xs uppercase tracking-wider opacity-0",
        className
      )}
      data-slot="organic-card-eyebrow"
      style={{ animationDelay: "200ms", ...style }}
    />
  )
}

export type OrganicCardTitleProps = ComponentPropsWithoutRef<"h3">

export function OrganicCardTitle({
  className,
  style,
  ...props
}: OrganicCardTitleProps) {
  return (
    <h3
      {...props}
      className={cn(
        "mb-2 animate-[organic-fade-in-up_600ms_cubic-bezier(0.23,1,0.32,1)_forwards] font-medium text-foreground text-xl opacity-0 lg:text-2xl",
        className
      )}
      data-slot="organic-card-title"
      style={{ animationDelay: "250ms", ...style }}
    />
  )
}

export type OrganicCardDescriptionProps = ComponentPropsWithoutRef<"p">

export function OrganicCardDescription({
  className,
  style,
  ...props
}: OrganicCardDescriptionProps) {
  return (
    <p
      {...props}
      className={cn(
        "animate-[organic-fade-in-up_600ms_cubic-bezier(0.23,1,0.32,1)_forwards] text-pretty text-base text-muted-foreground leading-relaxed opacity-0 lg:text-lg",
        className
      )}
      data-slot="organic-card-description"
      style={{ animationDelay: "300ms", ...style }}
    />
  )
}

export type OrganicCardBandProps = ComponentPropsWithoutRef<"svg">

export function OrganicCardBand({ className, ...props }: OrganicCardBandProps) {
  const { backgroundColor } = useOrganicCardContext()

  return (
    <svg
      {...props}
      className={cn("-mt-px -mr-px", className)}
      data-slot="organic-card-band"
      preserveAspectRatio="none"
      viewBox="0 0 670 111"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Callout card band</title>
      <path
        className="w-full transition-[d] duration-300 ease-in-out group-hover/calloutCard:[d:path('M670_0H0V91C0_102.046_8.9543_111_20_111H470C477.575_111_484.499_106.721_487.888_99.9469L522.347_31.0531C525.736_24.2789_532.66_20_540.234_20H650C661.046_20_670_11.0457_670_0Z')]"
        d="M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z"
        fill={backgroundColor}
      />
    </svg>
  )
}

export type OrganicCardFooterProps = ComponentPropsWithoutRef<"div">

export function OrganicCardFooter({
  className,
  ...props
}: OrganicCardFooterProps) {
  return (
    <div
      {...props}
      className={cn(
        "absolute bottom-3 flex w-full items-center justify-between px-4 md:bottom-4",
        className
      )}
      data-slot="organic-card-footer"
    />
  )
}

export type OrganicCardFooterLabelProps = ComponentPropsWithoutRef<"p">

export function OrganicCardFooterLabel({
  className,
  style,
  children = "Read more",
  ...props
}: OrganicCardFooterLabelProps) {
  return (
    <p
      {...props}
      className={cn(
        "animate-[organic-fade-in-up_600ms_cubic-bezier(0.23,1,0.32,1)_forwards] font-medium text-base text-foreground opacity-0 lg:text-lg",
        className
      )}
      data-slot="organic-card-footer-label"
      style={{ animationDelay: "350ms", ...style }}
    >
      {children}
    </p>
  )
}

export type OrganicCardFooterIconProps = ComponentPropsWithoutRef<"div">

export function OrganicCardFooterIcon({
  className,
  style,
  children,
  ...props
}: OrganicCardFooterIconProps) {
  return (
    <div
      {...props}
      className={cn(
        "flex size-8 animate-[organic-fade-in-up_600ms_cubic-bezier(0.23,1,0.32,1)_forwards] items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-transform duration-300 group-hover/organic-card:scale-110",
        className
      )}
      data-slot="organic-card-footer-icon"
      style={{ animationDelay: "400ms", ...style }}
    >
      {children ?? <ArrowRight className="size-4" />}
    </div>
  )
}
`;export{e as default};