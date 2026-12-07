var e=`// From Origin UI (https://coss.com/origin/tooltip), MIT. Copyright (c) 2025 coss.com and Origin UI.
// Adapted for Chloe's component shelf: imports point at files in this folder.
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
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../origin-hover-card/origin-hover-card";

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <div className="flex items-center gap-3">
        <img
          alt="Avatar"
          className="shrink-0 rounded-full"
          height={40}
          src="https://coss.com/origin/avatar-40-05.jpg"
          width={40}
        />
        <div className="space-y-0.5">
          <HoverCardTrigger asChild>
            <p>
              <a className="font-medium text-sm hover:underline" href="#">
                Keith Kennedy
              </a>
            </p>
          </HoverCardTrigger>
          <p className="text-muted-foreground text-xs">@k.kennedy</p>
        </div>
      </div>
      <HoverCardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              alt="Avatar"
              className="shrink-0 rounded-full"
              height={40}
              src="https://coss.com/origin/avatar-40-05.jpg"
              width={40}
            />
            <div className="space-y-0.5">
              <p className="font-medium text-sm">Keith Kennedy</p>
              <p className="text-muted-foreground text-xs">@k.kennedy</p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            Designer at{" "}
            <strong className="font-medium text-foreground">@coss.com</strong>.
            Crafting web experiences with Tailwind CSS.
          </p>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              <img
                alt="Friend 01"
                className="rounded-full ring-1 ring-background"
                height={20}
                src="https://coss.com/origin/avatar-20-04.jpg"
                width={20}
              />
              <img
                alt="Friend 02"
                className="rounded-full ring-1 ring-background"
                height={20}
                src="https://coss.com/origin/avatar-20-05.jpg"
                width={20}
              />
              <img
                alt="Friend 03"
                className="rounded-full ring-1 ring-background"
                height={20}
                src="https://coss.com/origin/avatar-20-06.jpg"
                width={20}
              />
            </div>
            <div className="text-muted-foreground text-xs">
              3 mutual friends
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
`;export{e as default};