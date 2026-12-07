var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/dock), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: Next.js process.env check changed to Vite's import.meta.env.DEV, based on the upstream demo, hotlinked gradient images swapped for local SVG gradient tiles, imports point at files on this shelf.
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

import { useEffect, useState } from "react"
import {
  BlocksIcon,
  CircleIcon,
  HexagonIcon,
  OctagonIcon,
  PentagonIcon,
  SquareIcon,
  TriangleIcon,
} from "lucide-react"

import {
  Dock,
  DockCard,
  DockCardInner,
  DockDivider,
} from "./cult-dock"

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const userAgent = navigator.userAgent
    const isSmall = window.matchMedia("(max-width: 768px)").matches
    const isMobile = Boolean(
      /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.exec(
        userAgent
      )
    )

    const isDev = import.meta.env.DEV
    if (isDev) setIsMobile(isSmall || isMobile)

    setIsMobile(isSmall && isMobile)
  }, [])

  return isMobile
}

// Main component to display the dock with cards
// Local gradient tiles (the upstream demo hotlinked mesh-gradient JPEGs from another site).
function meshTile(a: string, b: string) {
  return \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="130" height="130"><defs><radialGradient id="g" cx="0.3" cy="0.3" r="0.9"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></radialGradient></defs><rect width="130" height="130" fill="url(#g)"/></svg>\`
  )}\`
}
let gradients = [
  meshTile("#d1fae5", "#6ee7b7"),
  meshTile("#fbcfe8", "#f472b6"),
  meshTile("#e9d5ff", "#a78bfa"),
  meshTile("#bae6fd", "#38bdf8"),
  meshTile("#fde68a", "#d97706"),
  meshTile("#fecdd3", "#fb7185"),
  null,
  meshTile("#fed7aa", "#c2410c"),
]

function DockAnimation() {
  let openIcons = [
    <CircleIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
    <TriangleIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
    <SquareIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
    <PentagonIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
    <HexagonIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
    <OctagonIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
    null, // skip
    <BlocksIcon className="h-8 w-8 rounded-full fill-black stroke-black" />,
  ]

  const isMobile = useIsMobile()

  const responsiveOpenIcons = isMobile
    ? openIcons.slice(3, openIcons.length)
    : openIcons
  const responsiveGradients = isMobile
    ? gradients.slice(3, gradients.length)
    : gradients

  return (
    <div className="flex w-full items-center justify-center">
      <Dock>
        {responsiveGradients.map((src, index) =>
          src ? (
            <DockCard key={src} id={\`\${index}\`}>
              <DockCardInner src={src} id={\`\${index}\`}>
                {responsiveOpenIcons[index]}
              </DockCardInner>
            </DockCard>
          ) : (
            <DockDivider key={index} />
          )
        )}
      </Dock>
    </div>
  )
}

export default DockAnimation
`;export{e as default};