var e=`// From Cult UI (https://www.cult-ui.com/docs/components/illustration-card-grid), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: imports point at files on this shelf.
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

import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { GatewayEndpoint } from "../cult-gateway-endpoint-illustration/cult-gateway-endpoint-illustration"
import { GatewayRouting } from "../cult-gateway-route-illustration/cult-gateway-route-illustration"
import { GatewayOverhead } from "../cult-gateway-svg-illustration/cult-gateway-svg-illustration"

export type IllustrationCardGridItem = {
  id?: string
  title: ReactNode
  description: ReactNode
  illustration: ReactNode
  className?: string
  contentClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  illustrationClassName?: string
}

export type IllustrationCardGridProps = React.ComponentProps<"section"> & {
  items?: IllustrationCardGridItem[]
  cardClassName?: string
  contentClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  illustrationClassName?: string
}

export const DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS: IllustrationCardGridItem[] =
  [
    {
      id: "gateway-endpoint",
      title: "One API key, hundreds of models",
      description:
        "Unified billing and observability across your entire AI stack, with text, image, and video models.",
      illustration: <GatewayEndpoint />,
    },
    {
      id: "gateway-overhead",
      title: "Built-in failovers, better uptime",
      description:
        "Automatic fallbacks during provider outages so your app stays up even when a model goes down.",
      illustration: <GatewayOverhead />,
    },
    {
      id: "gateway-routing",
      title: "No markup, just list price",
      description: "Pay exactly what providers charge with no platform fees.",
      illustration: <GatewayRouting />,
    },
  ]

export function IllustrationCardGrid({
  items = DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS,
  className,
  cardClassName,
  contentClassName,
  titleClassName,
  descriptionClassName,
  illustrationClassName,
  ...props
}: IllustrationCardGridProps) {
  const largeScreenColumnsClass =
    items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"

  return (
    <section
      className={cn(
        "mx-auto grid w-full max-w-5xl grid-cols-1 border",
        largeScreenColumnsClass,
        className
      )}
      data-slot="illustration-card-grid"
      {...props}
    >
      {items.map((item, index) => {
        const isLastCard = index === items.length - 1

        return (
          <div
            className={cn(
              "flex flex-col gap-8 p-8 lg:h-[450px]",
              !isLastCard && "border-b lg:border-r lg:border-b-0",
              cardClassName,
              item.className
            )}
            data-slot="illustration-card-grid-item"
            key={item.id ?? index}
          >
            <div
              className={cn(
                "flex flex-col gap-4",
                contentClassName,
                item.contentClassName
              )}
              data-slot="illustration-card-grid-content"
            >
              <h3
                className={cn(
                  "text-balance font-medium text-2xl text-foreground/90 leading-8 tracking-[-0.96px]",
                  titleClassName,
                  item.titleClassName
                )}
                data-slot="illustration-card-grid-title"
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  "text-foreground/70",
                  descriptionClassName,
                  item.descriptionClassName
                )}
                data-slot="illustration-card-grid-description"
              >
                {item.description}
              </p>
            </div>
            <div
              className={cn(
                "pointer-events-none flex grow select-none items-end justify-center",
                illustrationClassName,
                item.illustrationClassName
              )}
              data-slot="illustration-card-grid-illustration"
            >
              {item.illustration}
            </div>
          </div>
        )
      })}
    </section>
  )
}
`;export{e as default};