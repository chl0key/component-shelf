var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/texture-button), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf.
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

import { ChevronLeft, Trash, X } from "lucide-react"

import { TextureButton } from "./cult-texture-button"

export default function TextureButtonDemo() {
  return (
    <div className="flex justify-center rounded-md px-4 py-6 md:px-0">
      <div>
        <div className="mt-4 flex max-w-lg flex-col gap-3">
          <div className="flex gap-3">
            <div>
              <TextureButton key="primary" size="sm">
                Primary
              </TextureButton>
            </div>
            <div className="">
              <TextureButton key="primary2">Primary</TextureButton>
            </div>
            <div className="hidden md:w-36">
              <TextureButton key="primary3" size="lg">
                Primary
              </TextureButton>
            </div>
          </div>
        </div>
        <div className="mt-4 flex max-w-lg flex-col gap-3">
          <div className="flex gap-3">
            <div>
              <TextureButton key="accent" variant="accent" size="sm">
                Accent
              </TextureButton>
            </div>
            <div className="">
              <TextureButton key="accent2" variant="accent">
                Accent
              </TextureButton>
            </div>
            <div className="hidden md:w-36">
              <TextureButton key="accent3" variant="accent" size="lg">
                Accent
              </TextureButton>
            </div>
          </div>
        </div>
        <div className="mt-4 flex max-w-lg flex-col gap-3">
          <div className="flex w-full gap-3">
            <div className="">
              <TextureButton key="secondary" variant="secondary" size="sm">
                Secondary
              </TextureButton>
            </div>
            <div className="">
              <TextureButton key="secondary2" variant="secondary">
                Secondary
              </TextureButton>
            </div>
            <div className="hidden md:w-48">
              <TextureButton key="secondary3" variant="secondary" size="lg">
                Secondary
              </TextureButton>
            </div>
          </div>
        </div>
        <div className="mt-4 flex max-w-lg flex-col gap-3">
          <div className="flex w-full gap-3">
            <div className="">
              <TextureButton key="destructive" variant="destructive" size="sm">
                Destructive
              </TextureButton>
            </div>
            <div className="">
              <TextureButton key="destructive2" variant="destructive">
                Destructive
              </TextureButton>
            </div>
            <div className="hidden md:w-48">
              <TextureButton key="destructive3" variant="destructive" size="lg">
                Destructive
              </TextureButton>
            </div>
          </div>
        </div>
        <div className="mt-4 flex max-w-lg flex-col gap-3">
          <div className="flex w-full gap-3">
            <div className="">
              <TextureButton key="minimal" variant="minimal" size="sm">
                Minimal
              </TextureButton>
            </div>
            <div className="">
              <TextureButton key="minimal2" variant="minimal">
                Minimal
              </TextureButton>
            </div>
            <div className="hidden md:w-48">
              <TextureButton key="minimal3" variant="minimal" size="lg">
                Minimal
              </TextureButton>
            </div>
          </div>
        </div>
        <div className="mt-4 flex max-w-xs flex-col gap-3">
          <div className="flex gap-3">
            <TextureButton key="icon1" variant="icon" size="icon">
              <ChevronLeft className="h-6 w-6 p-1" />
            </TextureButton>

            <TextureButton key="icon2" variant="icon" size="icon">
              <Trash className="h-5 w-6 p-1" />
            </TextureButton>

            <TextureButton key="icon3" variant="icon" size="icon">
              <X className="h-6 w-6 p-1" />
            </TextureButton>
          </div>
        </div>
      </div>
    </div>
  )
}
`;export{e as default};