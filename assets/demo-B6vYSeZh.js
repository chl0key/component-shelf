var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/collab-toolbar), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf, pravatar.cc photos swapped for local initial avatars.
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

import { CollabToolbar } from "./cult-collab-toolbar"

const avatars = [
  { name: "Jane Doe", imageUrl: initialAvatar("Jane Doe", "#6366f1") },
  { name: "Alex Kim", imageUrl: initialAvatar("Alex Kim", "#14b8a6") },
  { name: "Sam Taylor", imageUrl: initialAvatar("Sam Taylor", "#f97316") },
]

function CollabToolbarDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <CollabToolbar
        groups={[["phone", "desktop", "chat"], "avatars", ["upload", "menu"]]}
        avatars={avatars}
      />
    </div>
  )
}

export default CollabToolbarDemo

// Local initial avatars (the upstream demo hotlinked photos from pravatar.cc).
function initialAvatar(name: string, color: string) {
  return \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="\${color}"/><text x="50" y="62" font-family="sans-serif" font-size="40" fill="white" text-anchor="middle">\${name[0]}</text></svg>\`
  )}\`
}
`;export{e as default};